import { type Namespace } from '@/lib/i18n'

export const MESSAGE_SCOPES = {
  root: ['Common', 'Intl.Languages', 'PWA'],
  admin: ['Admin'],
  auth: [
    'Auth',
    'Components.CountrySelect',
    'Components.Dialog',
    'Components.PasswordInput',
    'Components.ThemeSwitch',
    'Intl.Countries',
    'Register',
  ],
  dashboard: [
    'CertificateCredential',
    'CertificateDetail',
    'CertificateEligibility',
    'CertificateErrors',
    'CertificateList',
    'CertificateOrg',
    'CertificatePdf',
    'CertificateQueue',
    'CertificateReview',
    'CertificateShare',
    'CertificateStatus',
    'CertificateWizard',
    'Components.Chart',
    'Components.CopyButton',
    'Components.CountrySelect',
    'Components.DataTable',
    'Components.DatePicker',
    'Components.Dialog',
    'Components.IconPicker',
    'Components.ImageCropper',
    'Components.InfoTip',
    'Components.MultiSelect',
    'Components.PasswordInput',
    'Components.PhoneInput',
    'Components.QrCode',
    'Components.RichTextEditor',
    'Components.Sidebar',
    'Components.ThemeSwitch',
    'CourseCommon',
    'CourseEditor',
    'CourseList',
    'CourseTranslate',
    'Dashboard',
    'Docs',
    'Help',
    'Intl.Countries',
    'Invitations',
    'Layout',
    'Learning',
    'Notifications',
    'Organization',
    'OrganizationAttention',
    'OrganizationRail',
    'Search',
    'Users',
  ],
  impersonation: ['Admin.impersonation'],
  invite: ['Invitations.errors', 'Invite'],
  join: ['Invitations.errors', 'Invite', 'JoinLink'],
  legalAccept: ['Auth', 'Components.ThemeSwitch', 'LegalAccept'],
  onboarding: ['Components.PhoneInput', 'Onboarding', 'Users'],
  onboardingError: ['Join'],
  profile: ['Components.CopyButton', 'Components.QrCode'],
  team: ['AdminEmails', 'LegalAdmin', 'Translations'],
  verify: ['CertificateVerify', 'Components.CopyButton', 'Components.QrCode'],
} as const satisfies Record<string, readonly Namespace[]>

export type MessageScope = keyof typeof MESSAGE_SCOPES

export type ViewerScope = 'admin' | 'impersonation' | 'team'

export const viewerScopes = ({
  canEdit,
  impersonating,
  isAdmin,
}: {
  canEdit: boolean
  impersonating: boolean
  isAdmin: boolean
}): ViewerScope[] => [
  ...(isAdmin ? ['admin' as const] : []),
  ...(canEdit ? ['team' as const] : []),
  ...(impersonating ? ['impersonation' as const] : []),
]
