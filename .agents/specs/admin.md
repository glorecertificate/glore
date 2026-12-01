# Platform admin area

- Only `isAdmin` users reach `/admin`. The admin layout answers not found for everyone else.
- Every action behind it calls `requireAdmin()` (`actions/admin/helpers.ts`), which reads a fresh session (cookie cache off) and rejects banned and non-admin users.
- Call admin `auth.api.*` only from `actions/admin/*`, after `requireAdmin`.
- Writes use `requireAdminWithLimit(action, max)` (per admin per hour).
- `adminAction()` returns `{ data, error: { code, message } }`. The client maps `code` to `Admin.errors` with `useAdminError`.
- The organization actions in `actions/admin/organizations.ts` (read, approve, reject, create, invite) follow the same rule, never `isAdmin` from `getCurrentUser`.
- Writes validate `db/queries/admin-organization.ts` schemas (ids, review comment, create and invite input with an `http` or `https` website) and answer `INVALID_INPUT` on a bad value.

## Screen anatomy

Layout, lists, dialogs, and focus rules of the admin pages: `.agents/references/screens/admin.md`.

## Users

- `/admin/users` is server paged (20 per page).
- `listAdminUsers` validates `adminUsersQuerySchema` (`db/queries/admin-user.ts`): search tokens over name, email, and username, plus role, status (active or pending), ban state, organization, and page.
- URL params (`users-params.ts`, nuqs): `q`, `role`, `status`, `banned`, `org`, `page`.
- The page reads `searchParams` with `createSearchParamsCache`. The client uses `useQueryStates` with `shallow: false` and a debounced search.
- `DataTable` runs in server mode through its `pagination` prop.
- `banUser` requires a reason (trimmed, 10 to 500 characters, `adminReasonSchema`) and accepts a future expiry.
- `suspendAccount` (`db/mutations/moderation.ts`) sets the ban, deletes the user's sessions, and records `account.suspended` in one transaction.
- Platform admins (`TARGET_IS_ADMIN`) and the acting admin (`SELF`) cannot be banned.
- `unbanUser` records `account.reinstated`.
- Better Auth lifts an expired ban at the next sign in. Lists treat an expired ban as not banned (`isBanActive`).
- `updateUserRole` calls `setPlatformRole` (advisory lock, `LAST_ADMIN` guard, no self change) and records `team.role_changed`.

## Team

- `/admin/team` lists admins and editors.
- `inviteTeamMember` creates the account with a random password (`signUpEmail`; `autoSignIn` stays `false`) and sets the platform role.
- It then calls `createTeamInvitation` (`db/mutations/team-invitation.ts`): a 32 byte `base64url` token valid for `invitationExpiryDays`, stored only as its SHA-256 `tokenHash`, and a `team.invited` event.
- `resendInvitation` calls `refreshTeamInvitation`, which locks the latest invitation without `acceptedAt`.
- It refuses a send within 60 seconds of the last one (`TOO_SOON`, measured on `updated_at`).
- It replaces the token, so the old link stops working, and replaces the expiry, so expired invitations come back to life. It records `team.invited`.
- Both paths send through `notify(event)` and the `team/invite` template (`notifications.md`).
- Zero delivered emails raise `SEND_FAILED` and keep the refreshed token.
- Tokens never reach payloads: `url` and `email` are in `PRIVATE_KEYS`, and the actions return only the email and the expiry.
- Role changes reuse `setPlatformRole`. Removal refuses the acting admin.
- `deleteTeamMember` accepts only a platform admin or editor (`NOT_FOUND` otherwise) and runs `eraseAccount` with the acting admin: the `SOLE_ORG_ADMIN` guard applies and `account.deleted` is recorded with the admin as actor.
- The removed person gets no "as you asked" mail.

## Certificates

- `/admin/certificates` is a server paged lookup (20 per page) over every non-draft certificate.
- `searchAdminCertificates` validates `adminCertificatesQuerySchema` (`db/queries/admin-certificate.ts`).
- A query that `normalizeCertificateCode` accepts (any case, with or without dashes) is an exact code match.
- Otherwise each token must match the code, the holder name (the snapshot name when the holder deleted the account), the holder email, or the organization name.
- Rows sort by `coalesce(submittedAt, createdAt)` descending.
- URL params (`certificates-params.ts`): `q`, `status`, `org`, `page`.
- Row actions: view (`/certificates/[id]`, open to platform admins) and revoke for approved certificates.
- Revoke goes through `ReasonDialog` and `revokeCertificate` (reason, `certificate.revoked` event, learner notice).
- Choosing an organization (`?org=ID`, or the organization name in a row) swaps the table for `OrganizationCertificatesPanel`.
- That panel is the same pipeline the organization tab shows: `OrganizationCertificates` with reassign, revoke, and view.
- It loads on demand through `listOrganizationCertificates(orgId)` and `listOrgTutors(orgId)`, both of which accept platform admins.
- `/certificates` redirects platform admins to `/admin/certificates`.

## Message scopes

- `Admin` reaches the client only for admins, `AdminEmails`, `LegalAdmin`, and `Translations` only for `canEdit`, and `Admin.impersonation` only while impersonating. `viewerScopes()` (`lib/message-scopes.ts`) maps the viewer to the scopes `admin`, `team`, `impersonation`.
- Nav labels for these pages live in `Layout`, so the sidebar and palette read no restricted namespace.
- A new admin or team page needs an audience entry in `message-scopes.test.ts`.

## Legal documents

- `/legal` (`canEdit`, outside the admin layout) manages `privacy` and `terms` through `actions/legal/manage.ts`: one draft per document, per-locale edits, history.
- The draft editor stores Markdown (`legal_translations.body`) in `RichContentEditor` `markdownSafe` (`architecture.md`).
- The title has a translate menu, and the Translate button beside the language tabs lists the locales with text.
- A pick flushes the pending body edit, then translates the title and body into the open tab as unsaved changes.
- It calls `POST /api/v1/ai/translate` (`features/translations/`) with no review step.
- Editors draft and edit. Only platform admins publish, with an effective date, a change note, and a material flag that counts for `terms` only.
- Publish needs all three locales with matching headings (`INCOMPLETE`, `HEADINGS_DIFFER`). A published version never changes.
- Mutations live in `db/mutations/legal.ts`, and they expire the `legalTag(slug)` cache and record the audit events.

## Audit

- `/admin/audit` is a server paged log (25 per page, newest first) of `activity_events` limited to `AUDITED_ACTIONS` (`db/queries/admin-audit.ts`).
- It orders by id, so seeded back-dated events sort after newer ones.
- Categories and their events:
  - moderation: `account.suspended`, `account.reinstated`.
  - access: `team.invited`, `team.role_changed`.
  - impersonation: `impersonation.started`, `impersonation.stopped`.
  - certificates: `certificate.revoked`.
  - organizations: `organization.application_decided`.
  - content: `content.translation_reviewed`, `course.locale_published`, `doc.locale_published`, `skill_group.updated`.
  - legal: `legal.version_published`, `legal.accepted`.
  - messages: `messages.published`, `messages.reset`. The target is the key and locale, linking to `/translations?q=<key>`.
  - settings: `settings.updated`, linking to `/admin/settings`.

### New audit actions

- To audit a new action, add the event to `AUDIT_ACTIONS`, an `Admin.audit.events.<action with dots as underscores>` message, and an entry in `EVENT_KEYS` (`audit.tsx`).

### Search and rows

- `exportAdminAudit` (`actions/admin/audit.ts`) returns the CSV of every event that matches the current filters, newest first, capped at 10,000 events (`AUDIT_EXPORT_LIMIT`, with a `truncated` flag).
- `AdminAuditExport` in the band downloads it. `lib/csv.ts` quotes cells and neutralizes formula starts.
- `listAdminAudit` validates `adminAuditQuerySchema`: `category`, `from` and `to` (`YYYY-MM-DD`, whole UTC days), `q`, and `page`.
- Each search token must match the actor or the affected person (name or email, joined through `metadata.userId` or `holderId`), the organization name, or the applicant name.
- URL params (`audit-params.ts`): `q`, `category`, `from`, `to`, `page`.
- `toAuditRows` is pure. It resolves the actor, the target (user, certificate code, organization) with a link, the organization, and the reason, comment, role, or expiry from the payload.
- A removed actor account renders as `unknownPerson`.
- Payloads never hold emails, URLs, or tokens (`PRIVATE_KEYS`).

## Settings

- `/admin/settings` edits `app_settings` (`getSettings`, `saveSettings` in `actions/admin/settings.ts`). `saveSettings` takes `requireAdminWithLimit('settings', 60)`.
- Keys: `email`, `phone` (international format), `website`, `social` (five optional http links), `legalEntity` (`name`, `address`, `country` code). Schemas, defaults, and `parseSettings` are pure (`lib/app-settings.ts`).
- Each key is validated alone. A missing or invalid stored value falls back to `config/metadata.json`.
- `saveAppSettings` (`db/mutations/app-settings.ts`) stores only keys that differ from the effective value and records `settings.updated` with the changed keys. The action then calls `updateTag(CacheTag.Settings)`.
- `loadSettings()` (`lib/settings.ts`) is a plain cached read with a defaults fallback, so emails and cron use it. The root layout feeds `SettingsProvider`, and client code calls `useSettings()`.
- The `/emails` preview has a Phone (390 px) and Desktop (640 px) toggle. The sandboxed frame scales down to fit the card, so it never scrolls the page sideways.
- Emails take `settings` as a prop (`EmailBaseProps`) and default to the config values, so React Email previews work unchanged.
- The email footer shows the address as plain text, with word joiners between digits so mail clients do not auto-link it. Below it, one row of round icon links: GloRe (`website`), then each filled `social` link in the order Instagram, Facebook, LinkedIn, X, YouTube. The 2x PNG glyphs are in `public/email/social/`.

## Overview

- `/admin` (`app/(dashboard)/admin/page.tsx`) replaces the old redirect to `/admin/team` and is the first `admin` navigation entry (`admin-overview`).
- The page awaits `getAdminOverview()` inside `DashboardPage` with `AdminOverviewSkeleton` as the fallback.
- A failed read renders `AdminOverviewError` (alert banner with a refresh retry).

### Page

- `AdminOverview` (`features/admin/overview.tsx`, server rendered, `Admin.overview` messages) opens with `AdminOverviewDecisions`: pending organization applications, certificate requests waiting past the last reminder day, and team invitations not accepted.
- Rows at zero hide.
- A divided figure strip follows (users, organizations, certificate requests with the average review time, courses), then `AdminOverviewPipeline` (status dots with neutral tracks) beside one lazy `Chart` of submitted and approved certificates per month, then `AdminOverviewHealth` (content health from `loadEditorSummary`).
- The band primary opens the oldest pending application (`decisions.oldestApplication`), or the certificates page when none is pending.

### Data and cache

- `getAdminOverview()` (`actions/admin/overview.ts`) is admin gated, returns the `adminAction` shape, and wraps one `'use cache'` query tagged `CacheTag.AdminOverview` with `cacheLife('minutes')`.
- `expireOrganizations`, `expireTeam`, and `expireAdminOverview` (`actions/admin/expire.ts`, `updateTag`) expire it.
- The application queue, sidebar pending counts, and overview therefore read fresh after a registration, an approval or rejection, an onboarding, a team change, or any certificate transition (`expireCertificateCaches`).
- The payload (`AdminOverview`, `db/queries/admin-overview.ts`) holds `users`: total, admins, editors, pending onboarding, active bans.
- It holds `organizations`: active, pending, rejected. Pending and rejected follow the sidebar badge rule: `approvedAt` null and no rejected admin join request.
- It holds `certificates`: `pipeline` by status without drafts, `drafts`, `total`.
- It holds `decisions`: the oldest pending application (`id`, `createdAt`) and the count of unaccepted team invitations. The query is also tagged `Organizations` and `TeamMembers`.
- It holds `monthly`: 12 UTC months of users joined, organizations registered and approved, certificates submitted and approved.
- It holds `review`: average and median hours from `submittedAt` to `reviewedAt`, overall and per month of `reviewedAt`.
- It also holds `waiting` for `submitted` and `in_review` requests, and `overdue` past the longest `reviewReminderDays`.
- Month helpers, rounding, and zero filling are pure (`toOverviewMonthly`, `toReviewMonthly`, `roundHours`).
- Charts load the shadcn `Chart` lazily (D17).

## Impersonation (D18)

### Setup

- Impersonation uses the stock Better Auth `admin()` plugin (`impersonateUser`, `stopImpersonating`).
- It runs with `allowImpersonatingAdmins: false` and `impersonationSessionDuration` from `impersonationMinutes` in `config/app.json` (15).
- The stock session carries `sessions.impersonated_by` (migration 0024, FK to `users.id`, cascade, so deleting the admin ends the session).
- A signed `admin_session` cookie holds the admin token.
- `isClosedAuthPath` closes `/api/auth/admin/*`, so only the actions in `actions/admin/impersonation.ts` start or stop impersonation.

### Start and stop

- `startImpersonation` rate limits, then runs `requireAdmin`, validates the reason, and calls `assertCanImpersonate` (`db/mutations/impersonation.ts`).
- `assertCanImpersonate` checks: target exists, is not the admin, is not an admin, is not banned, and is onboarded. It raises `ALREADY_IMPERSONATING` while a session is active.
- After the stock call it records `impersonation.started` (reason, session id, expiry).
- A failed audit undoes the start with the stock stop on the new cookies (sign out as the fallback), so the admin keeps the admin session.
- `stopImpersonation` reads the live session (`readImpersonation`), records `impersonation.stopped` with the start reason, then calls the stock stop.
- A failed audit keeps the session so the stop can be retried.
- A failed restore (admin session gone) signs the impersonation session out.
- The next request deletes an expired session, so stop then answers `NOT_IMPERSONATING` and the admin signs in again. `ImpersonationNotice` therefore stops 3 seconds before the expiry.
- Signing out drops the admin cookie.

### Guards and banner

- While `session.impersonatedBy` is set, the `impersonationGuard` plugin (`lib/impersonation-guard.ts`) answers `NOT_ALLOWED_WHILE_IMPERSONATING`.
- It blocks change email, change password, delete user, link and unlink account, set password, and session revocation.
- `deleteAccount`, `revokeSession`, and `revokeOtherSessions` check `isImpersonating()`.
- These actions are locked too: `changePassword`, `updateAccount` (a username or email change, locale stays open), `updatePrivacy`, `featureCertificate`, `transferOrganizationOwnership`, `deleteOrganization`, and `revokeCertificate`.
- They call `impersonationLocked()` (returns the error) or `assertNotImpersonating()` (throws it) from `actions/admin/impersonation-state.ts`.
- `queryError` turns the thrown error into the `NOT_ALLOWED_WHILE_IMPERSONATING` code (`IMPERSONATION_LOCKED`), and `useActionError` (`hooks/use-action-error.ts`) shows `Common.impersonationLocked`.
- The UI mirrors every lock.
- `(dashboard)/layout.tsx` passes `impersonating` (from `getImpersonation()`) to `SessionProvider`, and `useSession().impersonating` disables the triggers: password form, email and username fields, session revoke buttons, privacy switches, featured and revoke certificate buttons, ownership transfer, organization deletion, and account deletion.
- `ImpersonationLockNote` shows `Common.impersonationLocked` once per surface. The server locks stay the source of truth.
- A new action that changes credentials, identity, public exposure, ownership, or issued certificates MUST call one of them first.
- `/admin` answers not found because the target is not an admin.

### Banner

- `ImpersonationBanner` (server, mounted once in `(dashboard)/layout.tsx`) reads `getImpersonation()` from `actions/admin/impersonation-state.ts`.
- That read returns the session's `impersonatedBy`, the expiry, and the reason from the start event.
- The banner renders `ImpersonationNotice`: a fixed bottom pill with the name, reason, countdown, a stop button, and the automatic stop.
- Start and stop hard navigate with `window.location.assign`.

### Limits

- Impersonation is not read-only. Only the locked actions above refuse.
- Everything else the user can do stays open (profile edits, notification preferences, course progress, certificate drafts and requests, member and invitation management for an org admin), so the support reason in the start event is the control.
- Accepted risk (#289): admin pages read the viewer through the private `getSessionUser` cache (`revalidate: 60`, `expire: 600`), so a demoted or banned admin can see cached admin lists for up to 10 minutes. Every write and every `listAdmin*` action calls `requireAdmin`, so no change goes through.
- The Better Auth cookie cache (5 minutes) keeps serving a session deleted in the database, so a closed impersonation can linger in the browser for up to 5 minutes. The expiry is embedded in the cache and exact.
- Events written while impersonating name the impersonated user as actor. Only start and stop carry the admin.

## Translations

The `/translations` interface text editor: `content.md`, "Interface translations".
