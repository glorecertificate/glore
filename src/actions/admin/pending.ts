'use server'

import 'server-only'

import { adminAction, requireAdmin } from '@/actions/admin/helpers'
import { loadPendingCounts } from '@/actions/admin/pending-core'
import { getCurrentUser } from '@/actions/user'

export const getPendingCounts = async () => {
  const currentUser = await getCurrentUser()
  if (!currentUser.isAdmin) return { organizations: 0, team: 0 }

  const { error } = await adminAction(requireAdmin)
  if (error) return { organizations: 0, team: 0 }

  return await loadPendingCounts()
}
