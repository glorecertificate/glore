import 'server-only'

import { type ComponentProps, type ComponentType, createElement } from 'react'

import { eq } from 'drizzle-orm'
import { type AbstractIntlMessages } from 'next-intl'
import { createTransport } from 'nodemailer'
import { render } from 'react-email'

import { db } from '@/db/client'
import { users } from '@/db/schema/users'
import AccountConfirmEmailChangeEmail from '@/emails/account/confirm-email-change'
import AccountPasswordChangedEmail from '@/emails/account/password-changed'
import AccountStatusEmail from '@/emails/account/status'
import AccountWelcomeEmail from '@/emails/account/welcome'
import AuthInviteEmail from '@/emails/auth/invite'
import AuthRecoveryEmail from '@/emails/auth/recovery'
import AuthVerifyEmailEmail from '@/emails/auth/verify-email'
import CertificateAssignedEmail from '@/emails/certificate/assigned'
import CertificateDecisionEmail from '@/emails/certificate/decision'
import CertificateReminderEmail from '@/emails/certificate/reminder'
import CertificateReviewEmail from '@/emails/certificate/review'
import LearningEligibleEmail from '@/emails/learning/eligible'
import OrganizationApplicationDecisionEmail from '@/emails/organization/application-decision'
import OrganizationInvitationEmail from '@/emails/organization/invitation'
import OrganizationJoinRequestEmail from '@/emails/organization/join-request'
import OrganizationJoinRequestReceivedEmail from '@/emails/organization/join-request-received'
import OrganizationMembershipEmail from '@/emails/organization/membership'
import OrganizationRegistrationRequestEmail from '@/emails/organization/registration-request'
import TeamInviteEmail from '@/emails/team/invite'
import TeamRoleChangedEmail from '@/emails/team/role-changed'
import { type EmailBaseProps, type EmailCategory, type EmailTranslator, emailTranslator } from '@/emails/translate'
import { type AppSettings } from '@/lib/app-settings'
import { DEFAULT_LOCALE } from '@/lib/i18n'
import { loadMessages } from '@/lib/messages'
import { loadSettings } from '@/lib/settings'
import type defaultMessages from '~/messages/en.json'

type Messages = typeof defaultMessages

interface TemplateDefinition<P extends EmailBaseProps> {
  component: ComponentType<P>
  subject: (t: EmailTranslator, props: P) => string
}

const define = <P extends EmailBaseProps>(
  component: ComponentType<P>,
  subject: (t: EmailTranslator, props: P) => string
): TemplateDefinition<P> => ({ component, subject })

const JOIN_REQUEST_SUBJECTS = {
  accepted: 'subjectAccepted',
  pending: 'subjectPending',
  rejected: 'subjectRejected',
} as const

const TEMPLATES = {
  'account/confirm-email-change': define(AccountConfirmEmailChangeEmail, t => t('subject')),
  'account/password-changed': define(AccountPasswordChangedEmail, t => t('subject')),
  'account/status': define(AccountStatusEmail, (t, { kind }) => t(`subject_${kind}`)),
  'account/welcome': define(AccountWelcomeEmail, t => t('subject')),
  'auth/invite': define(AuthInviteEmail, t => t('subject')),
  'auth/recovery': define(AuthRecoveryEmail, t => t('subject')),
  'auth/verify-email': define(AuthVerifyEmailEmail, t => t('subject')),
  'certificate/assigned': define(CertificateAssignedEmail, (t, { kind = 'assigned' }) => t(`subject_${kind}`)),
  'certificate/decision': define(CertificateDecisionEmail, (t, { kind }) => t(`subject_${kind}`)),
  'certificate/reminder': define(CertificateReminderEmail, (t, { days, kind }) => t(`subject_${kind}`, { days })),
  'certificate/review': define(CertificateReviewEmail, (t, { status }) =>
    status === 'approved' ? t('subjectApproved') : t('subjectChanges')
  ),
  'learning/eligible': define(LearningEligibleEmail, t => t('subject')),
  'organization/application-decision': define(OrganizationApplicationDecisionEmail, (t, { organizationName, status }) =>
    t(`subject_${status}`, { organizationName })
  ),
  'organization/invitation': define(OrganizationInvitationEmail, (t, { kind, organizationName }) =>
    t(kind === 'reminder' ? 'subjectReminder' : 'subject', { organizationName })
  ),
  'organization/join-request': define(OrganizationJoinRequestEmail, (t, { organizationName, status }) =>
    t(JOIN_REQUEST_SUBJECTS[status], { organizationName })
  ),
  'organization/join-request-received': define(
    OrganizationJoinRequestReceivedEmail,
    (t, { organizationName, requesterName }) => t('subject', { organizationName, requesterName })
  ),
  'organization/membership': define(OrganizationMembershipEmail, (t, { kind, memberName, organizationName }) =>
    t(`subject_${kind}`, { memberName: memberName ?? '', organizationName })
  ),
  'organization/registration-request': define(OrganizationRegistrationRequestEmail, (t, { organizationName }) =>
    t('subject', { organizationName })
  ),
  'team/invite': define(TeamInviteEmail, t => t('subject')),
  'team/role-changed': define(TeamRoleChangedEmail, (t, { role }) => t(role ? 'subject_set' : 'subject_removed')),
}

type Templates = typeof TEMPLATES

export type TemplateName = keyof Templates

type TemplateProps<K extends TemplateName> = Omit<ComponentProps<Templates[K]['component']>, keyof EmailBaseProps>

export const EMAIL_TEMPLATE_NAMES = Object.keys(TEMPLATES) as TemplateName[]

export type EmailTemplate = { [K in TemplateName]: { name: K; props: TemplateProps<K> } }[TemplateName]

interface BuildOptions {
  category: EmailCategory | null
  locale: string
  messages: Messages
  settings?: AppSettings
  template: EmailTemplate
}

const buildEmail = ({ category, locale, messages, settings, template }: BuildOptions) => {
  const { component, subject } = TEMPLATES[template.name] as unknown as TemplateDefinition<
    EmailBaseProps & Record<string, unknown>
  >
  const props = { ...template.props, category, locale, messages: messages as AbstractIntlMessages, settings }

  return {
    element: createElement(component, props),
    subject: subject(emailTranslator(`Email.${template.name}`, props), props),
  }
}

interface RenderEmailOptions {
  category?: EmailCategory | null
  locale?: string
  template: EmailTemplate
}

export const renderEmail = async ({ category = null, locale = DEFAULT_LOCALE, template }: RenderEmailOptions) => {
  const [loaded, settings] = await Promise.all([loadMessages(locale), loadSettings()])
  const messages = loaded as unknown as Messages
  const { element, subject } = buildEmail({ category, locale, messages, settings, template })
  const [html, text] = await Promise.all([render(element), render(element, { plainText: true })])
  return { html, subject, text }
}

export const previewTemplate = (name: TemplateName) =>
  ({
    name,
    props: (TEMPLATES[name].component as { PreviewProps?: object }).PreviewProps ?? {},
  }) as EmailTemplate

const transports = {
  log: () => createTransport({ jsonTransport: true }),
  mailpit: () => createTransport({ host: 'localhost', port: 1025, secure: false }),
  smtp: () =>
    createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    }),
}

const isLocalApp = () => {
  const hostname = URL.canParse(process.env.APP_URL ?? '') ? new URL(process.env.APP_URL ?? '').hostname : ''
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname.endsWith('.localhost')
}

const resolveTransport = (): keyof typeof transports => {
  if (process.env.NODE_ENV !== 'production') return process.env.MAIL_TRANSPORT ?? 'smtp'
  return process.env.MAIL_TRANSPORT === 'mailpit' && isLocalApp() ? 'mailpit' : 'smtp'
}

const mailTransport = resolveTransport()

const transporter = transports[mailTransport]()

const recipientLocale = async (to: string | string[]) => {
  if (Array.isArray(to)) return DEFAULT_LOCALE
  const recipient = await db.query.users.findFirst({
    columns: { locale: true },
    where: eq(users.email, to.trim().toLowerCase()),
  })
  return recipient?.locale ?? DEFAULT_LOCALE
}

interface SendMailOptions {
  to: string | string[]
  template: EmailTemplate
  category?: EmailCategory | null
  locale?: string
  unsubscribeUrl?: string
}

export const sendMail = async ({
  category = null,
  locale: requestedLocale,
  template,
  to,
  unsubscribeUrl,
}: SendMailOptions) => {
  const locale = requestedLocale ?? (await recipientLocale(to))
  const [{ html, subject, text }, settings] = await Promise.all([
    renderEmail({ category, locale, template }),
    loadSettings(),
  ])
  const recipients = Array.isArray(to) ? to.join(', ') : to
  await transporter.sendMail({
    from: process.env.SMTP_SENDER,
    replyTo: settings.email,
    to: recipients,
    subject,
    html,
    text,
    headers: unsubscribeUrl
      ? { 'List-Unsubscribe': `<${unsubscribeUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' }
      : undefined,
  })
  if (mailTransport !== 'smtp') console.info(`[mail] ${template.name} to ${recipients}: ${subject}`)
}
