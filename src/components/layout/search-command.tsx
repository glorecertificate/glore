'use client'

import { type Route } from 'next'
import { useEffect, useEffectEvent, useRef, useState } from 'react'

import { type default as Fuse } from 'fuse.js'
import { useTranslations } from 'next-intl'

import { listCourses } from '@/actions/courses/queries'
import { MIN_QUERY_LENGTH, searchPlaceholderKey } from '@/actions/shell/scope'
import { type WorkspaceSearchResult, searchWorkspace } from '@/actions/shell/search'
import { certificateStatusLabelKey } from '@/components/features/certificates/status'
import { isListedCourse } from '@/components/features/courses/visibility'
import { useDocsSearch } from '@/components/features/docs/use-docs-search'
import { formatRoleLabel } from '@/components/features/organization/utils'
import {
  ArrowDownIcon,
  ArrowUpIcon,
  BookMarkedIcon,
  BookOpenIcon,
  Building2Icon,
  FileTextIcon,
  TriangleAlertIcon,
  UsersIcon,
} from '@/components/icons/registry'
import {
  type NavigationGroup,
  entriesFor,
  matchesEntry,
  showsOrganizationSwitcher,
} from '@/components/layout/navigation'
import { useNavigationLabels } from '@/components/layout/use-navigation-labels'
import { useI18n } from '@/components/providers/i18n'
import { useSession } from '@/components/providers/session'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { Spinner } from '@/components/ui/spinner'
import { type Course } from '@/db/queries/course'
import { useDebounce } from '@/hooks/use-debounce'
import { useProgressRouter } from '@/hooks/use-progress-router'

const IDLE_GROUPS: NavigationGroup[] = ['pages', 'actions', 'content', 'admin']
const GROUPS: NavigationGroup[] = ['pages', 'actions', 'settings', 'organization', 'content', 'admin']

interface RemoteResults extends WorkspaceSearchResult {
  failed: boolean
  query: string
}

export const SearchCommand = ({ open, onOpenChange, ...props }: React.ComponentProps<typeof Dialog>) => {
  const t = useTranslations('Search')
  const tOrganization = useTranslations('Organization')
  const tCertificates = useTranslations('CertificateStatus')
  const { push } = useProgressRouter()
  const { localize } = useI18n()
  const { organization: active, prefetchOrganizations, switchOrganization, user } = useSession()
  const docs = useDocsSearch()
  const [courses, setCourses] = useState<Course[]>([])
  const [fuse, setFuse] = useState<typeof Fuse | null>(null)
  const [query, setQuery] = useState('')
  const [remote, setRemote] = useState<RemoteResults | null>(null)
  const debouncedQuery = useDebounce(query, 200)
  const loaded = useRef(false)

  const placeholder = t(
    searchPlaceholderKey({ canEdit: user.canEdit, id: user.id, organizationId: active?.id ?? null, role: user.role })
  )

  const term = debouncedQuery.trim()
  const searching = term.length >= MIN_QUERY_LENGTH

  useEffect(() => {
    if (!open || loaded.current) return
    loaded.current = true

    const load = async () => {
      const [{ default: F }, { data }] = await Promise.all([import('fuse.js'), listCourses(), docs.load()])
      setFuse(() => F)
      if (data) setCourses(data)
    }

    void load()
  }, [docs, open])

  const prefetch = useEffectEvent(prefetchOrganizations)

  useEffect(() => {
    if (open) prefetch()
  }, [open])

  useEffect(() => {
    if (!searching) return undefined
    let current = true

    const run = async () => {
      const { data, error } = await searchWorkspace(term)
      if (current) {
        setRemote({
          certificates: data?.certificates ?? [],
          failed: Boolean(error),
          members: data?.members ?? [],
          query: term,
        })
      }
    }

    void run()
    return () => {
      current = false
    }
  }, [searching, term])

  const handleOpenChange = (next: boolean) => {
    if (!next) setQuery('')
    onOpenChange?.(next)
  }

  const navigate = (href: string) => {
    handleOpenChange(false)
    push(href as Route)
  }

  const selectOrganization = (id: number) => {
    handleOpenChange(false)
    switchOrganization(id)
  }

  const labels = useNavigationLabels()

  const headings = {
    actions: t('actions'),
    admin: t('admin'),
    content: t('content'),
    organization: t('organization'),
    pages: t('pages'),
    settings: t('settings'),
  } satisfies Record<NavigationGroup, string>

  const groups = (searching ? GROUPS : IDLE_GROUPS).map(group => ({
    entries: entriesFor(user, group).filter(
      entry => !searching || matchesEntry(`${headings[group]} ${labels[entry.id]}`, term)
    ),
    group,
  }))

  const searchableCourses = courses.flatMap(course =>
    isListedCourse(course, user) ? [{ ...course, localTitle: localize(course.title) }] : []
  )
  const courseResults =
    searching && fuse
      ? new fuse(searchableCourses, { ignoreLocation: true, keys: ['localTitle', 'slug'], threshold: 0.4 })
          .search(term)
          .slice(0, 6)
          .map(r => r.item)
      : searching
        ? []
        : searchableCourses.slice(0, 5)

  const docResults = searching ? docs.search(term, 5) : []
  const remoteResults = searching && remote?.query === term ? remote : null
  const certificateResults = remoteResults?.certificates ?? []
  const memberResults = remoteResults?.members ?? []
  const organizationResults =
    showsOrganizationSwitcher(user) && user.memberships.length > 1
      ? user.memberships.filter(
          ({ organization }) => !searching || matchesEntry(`${t('organizations')} ${organization.name}`, term)
        )
      : []

  const hasResults =
    groups.some(({ entries }) => entries.length > 0) ||
    organizationResults.length > 0 ||
    courseResults.length > 0 ||
    docResults.length > 0 ||
    certificateResults.length > 0 ||
    memberResults.length > 0
  const pendingRemote = searching && !remoteResults

  return (
    <Dialog onOpenChange={handleOpenChange} open={open} {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{t('trigger')}</DialogTitle>
        <DialogDescription>{placeholder}</DialogDescription>
      </DialogHeader>
      <DialogContent className="overflow-hidden p-0" showClose={false}>
        <Command
          className="**:data-[slot=command-input-wrapper]:h-12 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-input-wrapper]_svg]:size-5 [&_[cmdk-item]_svg]:size-5 **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground **:[[cmdk-group]]:px-2 **:[[cmdk-input]]:h-12 **:[[cmdk-item]]:px-2 **:[[cmdk-item]]:py-3"
          shouldFilter={false}
        >
          <CommandInput onValueChange={setQuery} placeholder={placeholder} value={query} />
          <CommandList>
            {!hasResults && searching && !pendingRemote && <CommandEmpty>{t('noResults')}</CommandEmpty>}
            {pendingRemote && (
              <output className="flex items-center gap-2 px-4 py-3 text-sm text-muted-foreground">
                <Spinner aria-hidden size="sm" />
                {t('searching')}
              </output>
            )}
            {remoteResults?.failed && (
              <p className="flex items-center gap-2 px-4 py-3 text-sm text-destructive-text" role="alert">
                <TriangleAlertIcon className="size-4 shrink-0" />
                {t('failed')}
              </p>
            )}

            {groups.map(({ entries, group }) =>
              entries.length > 0 ? (
                <CommandGroup heading={headings[group]} key={group}>
                  {entries.map(entry => (
                    <CommandItem key={entry.id} onSelect={() => navigate(entry.href)} value={`entry-${entry.id}`}>
                      <entry.icon />
                      <span>{labels[entry.id]}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              ) : null
            )}

            {organizationResults.length > 0 && (
              <CommandGroup heading={t('organizations')}>
                {organizationResults.map(({ organization, role }) => (
                  <CommandItem
                    key={organization.id}
                    onSelect={() => selectOrganization(organization.id)}
                    value={`organization-${organization.id}`}
                  >
                    <Building2Icon />
                    <span>{organization.name}</span>
                    <CommandShortcut>
                      {organization.id === active?.id ? t('current') : formatRoleLabel(role, tOrganization)}
                    </CommandShortcut>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}

            {courseResults.length > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup heading={t('courses')}>
                  {courseResults.map(course => (
                    <CommandItem
                      key={course.id}
                      onSelect={() => navigate(`/courses/${course.slug}`)}
                      value={`course-${course.id}`}
                    >
                      <BookOpenIcon />
                      <span>{course.localTitle}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </>
            )}

            {docResults.length > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup heading={t('docs')}>
                  {docResults.map(doc => (
                    <CommandItem key={doc.articleId} onSelect={() => navigate(doc.href)} value={`doc-${doc.articleId}`}>
                      <BookMarkedIcon />
                      <span>{doc.title}</span>
                      <CommandShortcut>{doc.categoryTitle}</CommandShortcut>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </>
            )}

            {certificateResults.length > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup heading={t('certificates')}>
                  {certificateResults.map(cert => {
                    const party = cert.isOwn ? cert.organizationName : cert.holderName
                    const status = tCertificates(
                      certificateStatusLabelKey(cert.status) as Parameters<typeof tCertificates>[0]
                    )
                    return (
                      <CommandItem
                        key={cert.id}
                        onSelect={() => navigate(`/certificates/${cert.id}`)}
                        value={`certificate-${cert.id}`}
                      >
                        <FileTextIcon />
                        <span>{cert.code ?? party}</span>
                        <CommandShortcut>{cert.code ? party : status}</CommandShortcut>
                      </CommandItem>
                    )
                  })}
                </CommandGroup>
              </>
            )}

            {memberResults.length > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup heading={t('members')}>
                  {memberResults.map(member => (
                    <CommandItem
                      key={member.id}
                      onSelect={() => navigate('/organization?tab=members')}
                      value={`member-${member.id}`}
                    >
                      <UsersIcon />
                      <span>{member.name}</span>
                      <CommandShortcut>{member.email}</CommandShortcut>
                    </CommandItem>
                  ))}
                </CommandGroup>
              </>
            )}
          </CommandList>
          <div className="hidden items-center gap-4 border-t px-4 py-2 text-xs text-muted-foreground sm:flex">
            <span className="flex items-center gap-1.5">
              <KbdGroup>
                <Kbd>
                  <ArrowUpIcon className="size-3" />
                  <span className="sr-only">{t('keyUp')}</span>
                </Kbd>
                <Kbd>
                  <ArrowDownIcon className="size-3" />
                  <span className="sr-only">{t('keyDown')}</span>
                </Kbd>
              </KbdGroup>
              {t('hintNavigate')}
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>{t('keyEnter')}</Kbd>
              {t('hintOpen')}
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>{t('keyEscape')}</Kbd>
              {t('hintClose')}
            </span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
