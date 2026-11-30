# Certificate screens

Notes on the picked layouts of the certificate screens. Rules and lifecycle: `.agents/specs/certificates.md`.

## Picks

| Screen           | Pick                  | Structure                                                                             |
| ---------------- | --------------------- | ------------------------------------------------------------------------------------- |
| Volunteer list   | C, tabbed table       | `DataTable` with `FilterRail`. The featured certificate is a star marker, not a card. |
| Detail           | D, journey and rail   | Main column plus a 320 px rail (Details, Share, Reviewer).                            |
| Request wizard   | A, one column         | Stepper and toolbar above one centered card. Review is a check-your-answers list.     |
| Review workspace | A, evidence and panel | Read-only evidence left, sticky 400 px "Your review" panel right.                     |
| Public verify    | A, verdict first      | Verdict row, holder, facts, tasks and skills, footer with code and QR.                |
| Tutor queue      | dash-tutor A          | One table. The Queue facet replaces the tabs. Start next review sits in the band.     |

## Calls made in the build

- The review panel is 400 px, not 320 px, because it holds inputs and not metadata.
- The wizard stepper and Save and exit sit in the page, not in the band, because the band is a server component and the step is client state.
- The list has no separate Sort control. Column headers sort, and phones get the table sort select.
- The row link is the certificate title. The action button is the second target.
- A draft shows no progress bar on the detail page. Its band action is Continue editing.
- The row action of the tutor queue stays Review or View.
- Nationality in the PDF still prints the country, because no demonym data exists (issue 62).

## Tutor queue

- Route: `/certificates`, for tutors.
- One `DataTable` with the `FilterRail`. The Queue facet (with counts) selects assigned to me (open), unassigned (org pool, self-claim), or completed.
- The band holds Start next review, which opens the oldest assigned request.
- Search and the status and waiting-time filters are nuqs params (`tab`, `q`, `status`, `age`) in a `FilterBar` with Clear filters. `/` focuses the search.
- A filtered empty table shows its own "No matches" state.
- Claim is optimistic: the row leaves the unassigned tab at once and returns with an error toast if the claim fails.
- The unassigned tab uses `DataTable` row selection: selected rows show a count and a "Claim N reviews" bulk action, and the table announces the count. The organization table shows a spinner while it loads.
- The age badge (`StatusBadge`: neutral, then warning at 3 days, danger at 7, `reviewReminderDays`) counts days since `submittedAt`. The tutor dashboard rows use the same badge.
- `changes_requested` rows show "waiting for volunteer".

## Organization pipeline

- `OrganizationCertificates` (in `features/certificates`) shows four `StatCard`s: submitted, in review, changes requested, approved.
- It has search and status and reviewer filters held in local state (no URL params, so it can sit in a tab).
- It has a `DataTable` with reassign, revoke, and view per row.
- Props: `certificates` from `listOrganizationCertificates(orgId)` (non-draft; org admins, representatives, and platform admins only) and `tutors` from `listOrgTutors(orgId)`.
- `/certificates` mounts it for the active org's admins and representatives.
- The organization tab and `/admin/certificates?org=ID` embed it through `OrganizationCertificatesPanel`.
- Platform admins reach `/certificates/[id]`, because the `canEdit` guard in the route layout lets admins through. `/certificates` redirects them to `/admin/certificates`.
