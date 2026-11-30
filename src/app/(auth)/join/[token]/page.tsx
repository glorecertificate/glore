import { Suspense } from 'react'

import { getTranslations } from 'next-intl/server'

import { getAuthUser } from '@/actions/auth'
import { getInviteLinkPreview } from '@/actions/organizations/previews'
import { AuthMain } from '@/components/features/auth/auth-frame'
import { InvitationStatus } from '@/components/features/organization/invite/invitation-status'
import { JoinLinkCard } from '@/components/features/organization/invite/join-link-card'
import { LoadingFallback } from '@/components/layout/loading-fallback'
import { MessagesScope } from '@/components/providers/messages-scope'
import { intlMetadata } from '@/lib/metadata'

export const generateMetadata = () =>
  intlMetadata({
    namespace: 'JoinLink',
    referrer: 'no-referrer',
    robots: { follow: false, index: false },
    title: 'metaTitle',
  })

const JoinContent = async ({ params }: { params: PageProps<'/join/[token]'>['params'] }) => {
  const [{ token }, user, tRoles] = await Promise.all([params, getAuthUser(), getTranslations('Organization')])
  const link = await getInviteLinkPreview(token, user?.id)
  const signedIn = Boolean(user)

  if (!link) return <InvitationStatus signedIn={signedIn} status="invalid" />
  if (link.state !== 'active') {
    return <InvitationStatus organization={link.organization.name} signedIn={signedIn} status={link.state} />
  }

  if (link.isMember) return <InvitationStatus organization={link.organization.name} signedIn status="member" />

  return (
    <JoinLinkCard
      email={user?.email}
      organization={link.organization}
      requiresApproval={link.requiresApproval}
      roleLabel={tRoles(`role_${link.role}`)}
      signedIn={signedIn}
      token={token}
    />
  )
}

const JoinPage = ({ params }: PageProps<'/join/[token]'>) => (
  <AuthMain size="md">
    <Suspense fallback={<LoadingFallback />}>
      <MessagesScope scope="join">
        <JoinContent params={params} />
      </MessagesScope>
    </Suspense>
  </AuthMain>
)

export default JoinPage
