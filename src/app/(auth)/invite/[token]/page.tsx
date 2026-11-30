import { Suspense } from 'react'

import { getTranslations } from 'next-intl/server'

import { getAuthUser } from '@/actions/auth'
import { getInvitationPreview } from '@/actions/organizations/previews'
import { AuthMain } from '@/components/features/auth/auth-frame'
import { InvitationCard } from '@/components/features/organization/invite/invitation-card'
import { InvitationStatus } from '@/components/features/organization/invite/invitation-status'
import { maskEmail } from '@/components/features/organization/utils'
import { LoadingFallback } from '@/components/layout/loading-fallback'
import { MessagesScope } from '@/components/providers/messages-scope'
import { normalizeEmail } from '@/db/mutations/invitation'
import { intlMetadata } from '@/lib/metadata'

export const generateMetadata = () =>
  intlMetadata({
    namespace: 'Invite',
    referrer: 'no-referrer',
    robots: { follow: false, index: false },
    title: 'metaTitle',
  })

const InviteContent = async ({
  params,
  searchParams,
}: {
  params: PageProps<'/invite/[token]'>['params']
  searchParams: PageProps<'/invite/[token]'>['searchParams']
}) => {
  const [{ token }, { proof }] = await Promise.all([params, searchParams])
  const proofValue = typeof proof === 'string' ? proof : undefined
  const [user, invitation, tRoles] = await Promise.all([
    getAuthUser(),
    getInvitationPreview(token, proofValue),
    getTranslations('Organization'),
  ])
  const signedIn = Boolean(user)

  if (!invitation) return <InvitationStatus signedIn={signedIn} status="invalid" />
  if (invitation.state !== 'pending') {
    return (
      <InvitationStatus organization={invitation.organization.name} signedIn={signedIn} status={invitation.state} />
    )
  }

  const props = {
    email: invitation.email,
    expiresAt: invitation.expiresAt,
    inviterName: invitation.inviterName,
    message: invitation.message,
    organization: invitation.organization,
    roleLabel: tRoles(`role_${invitation.role}`),
    token,
  }

  if (!user) {
    return (
      <InvitationCard
        {...props}
        proof={invitation.proofValid ? proofValue : undefined}
        view={invitation.accountExists ? 'sign_in' : 'create_account'}
      />
    )
  }

  const isRecipient = invitation.userId
    ? invitation.userId === user.id
    : normalizeEmail(user.email) === normalizeEmail(invitation.email)

  if (isRecipient) return <InvitationCard {...props} view="accept" />
  return <InvitationCard {...props} currentEmail={user.email} email={maskEmail(invitation.email)} view="mismatch" />
}

const InvitePage = ({ params, searchParams }: PageProps<'/invite/[token]'>) => (
  <AuthMain size="md">
    <Suspense fallback={<LoadingFallback />}>
      <MessagesScope scope="invite">
        <InviteContent params={params} searchParams={searchParams} />
      </MessagesScope>
    </Suspense>
  </AuthMain>
)

export default InvitePage
