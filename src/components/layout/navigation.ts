import { type Route } from 'next'

import {
  ActivityIcon,
  AtSignIcon,
  AwardIcon,
  BadgeCheckIcon,
  BellIcon,
  BellRingIcon,
  BookMarkedIcon,
  BookOpenIcon,
  Building2Icon,
  BuildingIcon,
  ChartNoAxesCombinedIcon,
  ClipboardListIcon,
  CompassIcon,
  DownloadIcon,
  EyeOffIcon,
  FilePlus2Icon,
  InfoIcon,
  LanguagesIcon,
  LayoutDashboardIcon,
  LayoutGridIcon,
  MailIcon,
  MailPlusIcon,
  ScaleIcon,
  Settings2Icon,
  SettingsIcon,
  ShieldCheckIcon,
  ShieldUserIcon,
  UserPlusIcon,
  UserRoundIcon,
  UserRoundPlusIcon,
  UsersIcon,
} from '@/components/icons/registry'
import { type OrganizationMembershipRole } from '@/db/queries/organization'
import { type Icon } from '@/lib/types'

export interface NavigationViewer {
  canEdit: boolean
  isAdmin: boolean
  role: OrganizationMembershipRole | null
}

export type NavigationGroup = 'actions' | 'admin' | 'content' | 'organization' | 'pages' | 'settings'

export type NavigationId =
  | 'admin-audit'
  | 'admin-certificates'
  | 'admin-emails'
  | 'admin-legal'
  | 'admin-organizations'
  | 'admin-overview'
  | 'admin-settings'
  | 'admin-team'
  | 'admin-translations'
  | 'admin-users'
  | 'about'
  | 'certificates'
  | 'courses'
  | 'dashboard'
  | 'docs'
  | 'invite-members'
  | 'notifications'
  | 'organization'
  | 'organization-activity'
  | 'organization-certificates'
  | 'organization-insights'
  | 'organization-invitations'
  | 'organization-members'
  | 'organization-overview'
  | 'organization-requests'
  | 'organization-settings'
  | 'register-organization'
  | 'request-certificate'
  | 'settings'
  | 'settings-account'
  | 'settings-data'
  | 'settings-notifications'
  | 'settings-privacy'
  | 'settings-profile'
  | 'settings-security'
  | 'skills-framework'

interface NavigationEntry {
  group: NavigationGroup
  href: Route
  icon: Icon
  id: NavigationId
  sidebar?: boolean
  visible: (viewer: NavigationViewer) => boolean
}

const everyone = () => true
const orgMember = ({ canEdit }: NavigationViewer) => !canEdit
const isManager = ({ canEdit, role }: NavigationViewer) => !canEdit && (role === 'admin' || role === 'representative')
const isOwner = ({ canEdit, role }: NavigationViewer) => !canEdit && role === 'admin'
const isVolunteer = ({ canEdit, role }: NavigationViewer) => !canEdit && role === 'volunteer'
const isAdmin = ({ isAdmin: admin }: NavigationViewer) => admin
const isTeam = ({ canEdit, isAdmin: admin }: NavigationViewer) => admin || canEdit

const NAVIGATION: NavigationEntry[] = [
  { group: 'pages', href: '/dashboard', icon: LayoutDashboardIcon, id: 'dashboard', sidebar: true, visible: everyone },
  {
    group: 'pages',
    href: '/organization' as Route,
    icon: Building2Icon,
    id: 'organization',
    sidebar: true,
    visible: isManager,
  },
  { group: 'pages', href: '/courses', icon: BookOpenIcon, id: 'courses', sidebar: true, visible: everyone },
  {
    group: 'pages',
    href: '/certificates',
    icon: AwardIcon,
    id: 'certificates',
    sidebar: true,
    visible: ({ canEdit, role }) => !canEdit && role !== 'learner',
  },
  { group: 'pages', href: '/docs', icon: BookMarkedIcon, id: 'docs', sidebar: true, visible: everyone },
  { group: 'pages', href: '/notifications' as Route, icon: BellIcon, id: 'notifications', visible: everyone },
  { group: 'pages', href: '/about', icon: InfoIcon, id: 'about', visible: everyone },
  { group: 'settings', href: '/settings', icon: SettingsIcon, id: 'settings', visible: everyone },
  {
    group: 'settings',
    href: '/settings?tab=profile' as Route,
    icon: UserRoundIcon,
    id: 'settings-profile',
    visible: everyone,
  },
  {
    group: 'settings',
    href: '/settings?tab=account' as Route,
    icon: AtSignIcon,
    id: 'settings-account',
    visible: everyone,
  },
  {
    group: 'settings',
    href: '/settings?tab=privacy' as Route,
    icon: EyeOffIcon,
    id: 'settings-privacy',
    visible: everyone,
  },
  {
    group: 'settings',
    href: '/settings?tab=notifications' as Route,
    icon: BellRingIcon,
    id: 'settings-notifications',
    visible: everyone,
  },
  {
    group: 'settings',
    href: '/settings?tab=security' as Route,
    icon: ShieldCheckIcon,
    id: 'settings-security',
    visible: everyone,
  },
  {
    group: 'settings',
    href: '/settings?tab=data' as Route,
    icon: DownloadIcon,
    id: 'settings-data',
    visible: everyone,
  },
  {
    group: 'organization',
    href: '/organization?tab=overview' as Route,
    icon: LayoutGridIcon,
    id: 'organization-overview',
    visible: isManager,
  },
  {
    group: 'organization',
    href: '/organization?tab=members' as Route,
    icon: UsersIcon,
    id: 'organization-members',
    visible: isManager,
  },
  {
    group: 'organization',
    href: '/organization?tab=invitations' as Route,
    icon: MailPlusIcon,
    id: 'organization-invitations',
    visible: isManager,
  },
  {
    group: 'organization',
    href: '/organization?tab=requests' as Route,
    icon: UserRoundPlusIcon,
    id: 'organization-requests',
    visible: isManager,
  },
  {
    group: 'organization',
    href: '/organization?tab=certificates' as Route,
    icon: AwardIcon,
    id: 'organization-certificates',
    visible: isManager,
  },
  {
    group: 'organization',
    href: '/organization?tab=insights' as Route,
    icon: ChartNoAxesCombinedIcon,
    id: 'organization-insights',
    visible: isManager,
  },
  {
    group: 'organization',
    href: '/organization?tab=activity' as Route,
    icon: ActivityIcon,
    id: 'organization-activity',
    visible: isManager,
  },
  {
    group: 'organization',
    href: '/organization?tab=settings' as Route,
    icon: SettingsIcon,
    id: 'organization-settings',
    visible: isOwner,
  },
  {
    group: 'admin',
    href: '/admin',
    icon: ChartNoAxesCombinedIcon,
    id: 'admin-overview',
    visible: isAdmin,
  },
  { group: 'admin', href: '/admin/team', icon: ShieldUserIcon, id: 'admin-team', visible: isAdmin },
  { group: 'admin', href: '/admin/organizations', icon: Building2Icon, id: 'admin-organizations', visible: isAdmin },
  { group: 'admin', href: '/admin/users' as Route, icon: UsersIcon, id: 'admin-users', visible: isAdmin },
  { group: 'admin', href: '/admin/certificates', icon: BadgeCheckIcon, id: 'admin-certificates', visible: isAdmin },
  { group: 'admin', href: '/admin/audit', icon: ClipboardListIcon, id: 'admin-audit', visible: isAdmin },
  { group: 'admin', href: '/admin/settings', icon: Settings2Icon, id: 'admin-settings', visible: isAdmin },
  {
    group: 'content',
    href: '/translations' as Route,
    icon: LanguagesIcon,
    id: 'admin-translations',
    visible: isTeam,
  },
  { group: 'content', href: '/emails' as Route, icon: MailIcon, id: 'admin-emails', visible: isTeam },
  { group: 'content', href: '/legal' as Route, icon: ScaleIcon, id: 'admin-legal', visible: isTeam },
  {
    group: 'actions',
    href: '/certificates/new',
    icon: FilePlus2Icon,
    id: 'request-certificate',
    visible: isVolunteer,
  },
  {
    group: 'actions',
    href: '/organization?tab=invitations' as Route,
    icon: UserPlusIcon,
    id: 'invite-members',
    visible: isManager,
  },
  { group: 'actions', href: '/register', icon: BuildingIcon, id: 'register-organization', visible: orgMember },
  {
    group: 'actions',
    href: '/courses/skills' as Route,
    icon: CompassIcon,
    id: 'skills-framework',
    visible: ({ canEdit }) => canEdit,
  },
]

export const navigationHref = (id: NavigationId) => {
  const entry = NAVIGATION.find(item => item.id === id)
  if (!entry) throw new Error(`Unknown navigation entry: ${id}`)
  return entry.href
}

export const entriesFor = (viewer: NavigationViewer, group?: NavigationGroup) =>
  NAVIGATION.filter(entry => (group ? entry.group === group : true) && entry.visible(viewer))

export const sidebarEntriesFor = (viewer: NavigationViewer) =>
  NAVIGATION.filter(entry => entry.sidebar && entry.visible(viewer))

export const adminSectionHref = (viewer: NavigationViewer) => entriesFor(viewer, 'admin')[0]?.href ?? null

export const showsOrganizationSwitcher = ({ canEdit }: Pick<NavigationViewer, 'canEdit'>) => !canEdit

export const matchesEntry = (label: string, query: string) => {
  const terms = query.toLowerCase().split(/\s+/u).filter(Boolean)
  const haystack = label.toLowerCase()
  return terms.every(term => haystack.includes(term))
}
