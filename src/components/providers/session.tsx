'use client'

import { type Route } from 'next'
import { createContext, use, useEffect, useRef, useState, useTransition } from 'react'

import { type User } from '@/db/queries/user'
import { useCookies } from '@/hooks/use-cookies'
import { useProgressRouter } from '@/hooks/use-progress-router'
import { APP_ROOT, ORGANIZATION_PARAM } from '@/lib/constants'
import { reportClientUser } from '@/lib/error-reporting'
import { prefetchFull } from '@/lib/prefetch'

interface SessionContextValue {
  impersonating?: boolean
  user: User
  organizationId?: number
}

const organizationHref = (id: number) => `${APP_ROOT}?${ORGANIZATION_PARAM}=${id}`

const useSessionContext = (value: SessionContextValue) => {
  const cookies = useCookies()
  const cookiesRef = useRef(cookies)
  cookiesRef.current = cookies
  const router = useProgressRouter()
  const [switching, startSwitching] = useTransition()

  const [userState, setUser] = useState(value.user)
  const [prev, setPrev] = useState(value.user)
  const [orgId, setOrgId] = useState(value.organizationId)

  if (value.user !== prev) {
    setPrev(value.user)
    setUser(value.user)
  }

  const impersonating = value.impersonating ?? false
  const userId = userState.id

  useEffect(() => {
    void reportClientUser(userId, impersonating)
    return () => void reportClientUser(null)
  }, [impersonating, userId])

  const organization = userState.organizations.find(({ id }) => id === orgId) ?? null
  const role = organization?.role ?? null

  const setOrganization = (id: number) => {
    setOrgId(id)
    cookiesRef.current.set('org', id)
  }

  const prefetchOrganizations = () => {
    for (const { organization: other } of userState.memberships) {
      if (other.id !== orgId) prefetchFull(router, organizationHref(other.id))
    }
  }

  const switchOrganization = (id: number) => {
    setOrganization(id)
    startSwitching(() => router.push(organizationHref(id) as Route))
  }

  const updateOrganization = (id: number, patch: Partial<User['organizations'][number]>) => {
    setUser(current => ({
      ...current,
      organizations: current.organizations.map(org => (org.id === id ? { ...org, ...patch } : org)),
      memberships: current.memberships.map(membership =>
        membership.organization.id === id
          ? {
              ...membership,
              ...(patch.role ? { role: patch.role } : {}),
              organization: {
                ...membership.organization,
                ...(patch.name ? { name: patch.name } : {}),
                ...('avatarUrl' in patch
                  ? { profile: { ...membership.organization.profile, avatarUrl: patch.avatarUrl ?? null } }
                  : {}),
              },
            }
          : membership
      ),
    }))
  }

  const user = {
    ...userState,
    isLearner: role === 'learner',
    isOrgAdmin: role === 'admin',
    isRepresentative: role === 'representative',
    isTutor: role === 'tutor',
    isVolunteer: role === 'volunteer',
    role,
  }

  return {
    impersonating,
    user,
    setUser,
    organization,
    prefetchOrganizations,
    setOrganization,
    switchOrganization,
    switching,
    updateOrganization,
  }
}

const SessionContext = createContext<ReturnType<typeof useSessionContext> | null>(null)

export const SessionProvider = ({ children, ...props }: React.PropsWithChildren<SessionContextValue>) => {
  const value = useSessionContext(props)
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export const useSession = () => {
  const context = use(SessionContext)
  if (!context) throw new Error('useSession must be used within a SessionProvider')
  return context
}
