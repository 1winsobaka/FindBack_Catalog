# FindBack Catalog — Implementation Plan

## 1. Analysis Summary

### Product goal
Build a small client-side "FindBack Catalog" application for a school. Found items are recorded in one catalog, students and parents can search the catalog and submit ownership claims, and moderators can review claims and manage item cards.

### Target users
- Students aged 14–17 who lost or found items.
- Parents who search for an item on behalf of a child.
- Teachers, duty staff, and reception staff who act as moderators.
- School administration that needs a more orderly lost-and-found process.

### Mandatory requirements

| ID | Requirement | Implementation acceptance focus |
|---|---|---|
| FR-001 | Add a found item with photo, title, category, found location, date, and pickup location. | Required-field validation, supported image validation, new item appears in catalog and persists. |
| FR-002 | View the catalog of found items. | Catalog cards show photo, title, category, location, date, pickup location, and status. |
| FR-003 | Search by title and filter by category. | Search is case-insensitive and works together with category filtering. |
| FR-004 | Submit an ownership claim with distinguishing details. | A selected item and claimant details/description create a pending claim. |
| FR-005 | Moderators review ownership claims. | Moderator view shows pending claims and item/claim details for decision-making. |
| FR-006 | Mark an item returned after moderator approval. | Approving changes item status to "Повернуто"; rejecting leaves it searchable. |
| FR-007 | Provide moderator controls to edit, delete, and approve items/claims. | Authenticated-role simulation exposes controls only in moderator mode. |
| FR-008 | Allow login through a school account or name plus class. | MVP will use a local role/profile form; no real authentication is possible without a backend. |
| NFR-001 | Collect the minimum personal data. | Store only name/nickname, class/role, item details, claims, and moderator decisions; no sensitive fields. |
| NFR-002 | Keep contact data visible only to moderators. | Do not collect or display contact details in MVP. |
| NFR-003 | Keep the interface simple and understandable. | Semantic, accessible labels and clear feedback states. |
| NFR-004 | Support mobile and desktop layouts. | Responsive CSS, touch targets, one-column mobile layout. |
| NFR-005 | Restrict uploaded file format and size. | Proposed default: JPG, PNG, or WebP, maximum 2 MB per image. |

### Acceptance criteria
- New items persist after browser refresh.
- Search and category filter can be cleared and used together.
- An ownership claim is visible to the moderator and linked to the correct item.
- Moderator approval marks the item "Повернуто" and removes the approved claim from pending.
- Rejection does not change the item status.
- Moderator actions are available only after selecting moderator role in the local profile.
- Invalid, unsupported, oversized, or missing required data is rejected with a visible message.
- Layout remains usable at approximately 320 px mobile width and at desktop width.
- No framework, package, external API, backend, or server database is used.

### Technical constraints
- HTML5, CSS3, and vanilla JavaScript only.
- `LocalStorage` may be used for catalog, claims, and local profile/role state.
- No React, Angular, Vue, Bootstrap, Tailwind, Node.js backend, external APIs, or server database.
- Separate structure, styles, and application logic.
- Follow KISS, avoid duplication, use clear function names and semantic HTML.

### Existing implementation
- `docs/README.md` contains the product overview and MVP scope.
- `docs/requirements.md` defines FR-001 through FR-008 and NFR-001 through NFR-005.
- `docs/user_person.md` defines student, finder, moderator, and school personas.
- `docs/jobs_to_be_done.md` contains an additional persona set with minor age/class differences.
- `docs/test_cases.md` contains initial test scenarios, including a file-limit test marked blocked.
- `docs/ai_audit.md` duplicates test content and is not a source implementation.
- `docs/workflow.md` and `docs/problems.md` are empty.
- `docs/product.md` is empty.
- `docs/index.html` exists, but it does not contain HTML application markup; it contains plan text.
- There is no `css/`, `js/`, or `assets/` implementation and no application entry point in a conventional location.
- No source repository instructions or Copilot instruction/skill files were found.

## 2. Proposed file structure

```text
index.html
css/
  style.css
js/
  app.js
assets/
  (optional generated or fallback image assets)
docs/
  README.md
  requirements.md
  user_person.md
  test_cases.md
  implementation_plan.md
```

Keeping the implementation in one `js/app.js` is appropriate for this small prototype. The first version should use separate DOM, data, validation, rendering, and event-handler functions inside that file rather than introducing unnecessary modules or build tooling.

`docs/index.html` should not remain as an application entry point; either it should be replaced with redirect metadata/documentation or it should be moved/removed when implementation begins. This plan proposes retaining the conventional root `index.html` and not changing documentation files until approved.

## 3. Data model

Use versioned LocalStorage keys with one JSON object for each domain:

- `findback.profile`: local display name, class, and selected role.
- `findback.items`: item ID, title, category, found location, found date, pickup location, photo data URL, status, created date.
- `findback.claims`: claim ID, item ID, claimant name/class, distinguishing description, status, created date.

Photo storage should use a resized/compressed data URL only if the browser can perform it without a dependency. If resizing is omitted, the 2 MB limit must be enforced before `FileReader` stores data. Seed data may be included for a usable first demonstration, but must be clearly distinguishable from user-created records.

## 4. Implementation steps

1. **Document shell** — create root `index.html` with semantic header, navigation, main views, forms, catalog region, moderator region, and status/alert areas.
   - Covers: FR-001 through FR-008, NFR-003.
2. **Responsive presentation** — create `css/style.css` with a mobile-first layout, card/grid styles, form styles, status badges, modal/dialog styling if needed, and keyboard/focus states.
   - Covers: NFR-003, NFR-004.
3. **State initialization** — implement safe JSON read/write helpers and schema initialization in `js/app.js`.
   - Covers: FR-001, FR-002, FR-004, FR-006.
4. **Local profile and role selection** — implement name/class entry and explicit User/Moderator role selection.
   - Covers: FR-008, FR-007.
   - This is a prototype role switch, not secure authentication.
5. **Add-item workflow** — validate text fields, image MIME type and size, optional image preview, and persist a new item.
   - Covers: FR-001, NFR-001, NFR-005.
6. **Catalog workflow** — render all active/returned cards and implement title search plus category filtering.
   - Covers: FR-002, FR-003.
7. **Claim workflow** — let a user select an item and submit distinguishing details plus local profile data.
   - Covers: FR-004.
8. **Moderator workflow** — list pending claims, approve/reject claims, edit item fields, delete items, and mark/restore statuses.
   - Covers: FR-005, FR-006, FR-007.
9. **Defensive behavior** — prevent duplicate submissions, escape rendered text, recover from malformed LocalStorage, confirm destructive actions, and keep pending state consistent.
   - Covers: NFR-001 and reliable acceptance behavior.
10. **Verification** — run targeted browser/manual tests and a final console/markup review.

## 5. Verification steps

| Verification | Requirements |
|---|---|
| Add a valid item, refresh, and confirm it remains in the catalog. | FR-001, FR-002 |
| Submit missing/invalid fields and confirm visible validation errors. | FR-001, NFR-005 |
| Upload `.txt`, oversized JPG/PNG, and valid JPG/PNG/WebP files. | NFR-005 |
| Search partial text with typos/alternate case and filter by category. | FR-003 |
| Submit two claims for one item and verify both appear pending. | FR-004, FR-005 |
| Submit a claim without distinctive details and verify rejection. | FR-004 |
| Approve one claim; verify item status becomes "Повернуто" and claim leaves pending. | FR-005, FR-006 |
| Reject a claim; verify item status remains unchanged and claim no longer remains pending. | FR-005 |
| Edit/delete an item as moderator and verify catalog updates and persistence. | FR-007 |
| Switch to user role and verify moderator controls are unavailable. | FR-008 |
| Load at 320 px and desktop widths; navigate without horizontal overflow. | NFR-003, NFR-004 |
| Inspect LocalStorage for absence of phone, address, birth date, documents, biometrics, or other prohibited data. | NFR-001, NFR-002 |
| Run in a browser with JavaScript disabled and ensure no misleading success state. | NFR-003 |

Automated tests are optional at this stage because no test framework or build environment should be added. A browser console check and direct/manual acceptance checklist are sufficient for the vanilla prototype.

## 6. Contradictions and unresolved decisions

1. **Real authentication vs. local-only constraint:** FR-008 calls for a school account or name/class login, but no backend, external API, or secure session storage is permitted. This plan interprets it as a local profile and role selector only. Server-backed authentication remains outside MVP scope.
2. **Moderator security:** Client-side role selection cannot prevent a technical user from inspecting or changing LocalStorage or JavaScript. It is suitable only for a prototype; moderation trust is not a security boundary.
3. **File limits:** README and tests mention format/size restrictions but do not define exact values. Proposed limits are JPG/PNG/WebP and 2 MB; approval is required.
4. **Photo privacy:** README says to avoid people/documents and allows hidden photos, but the requirement set does not define moderation or obscuring behavior. MVP should reject obvious metadata? In-browser JPEG metadata is not routinely inspected, and image-content recognition would require extra complexity.
5. **Claim verification:** No exact approval/rejection process or hidden characteristic field is specified. MVP will use a required distinguishing-description field and moderator decision buttons.
6. **Contacts:** NFR-002 requires restricted contact data, but no contact field is specified. The MVP should collect no contact fields.
7. **Duplicate documentation:** `jobs_to_be_done.md` says Андрій is 16 and 10th grade, while `user_person.md` says 11th grade. This plan uses role and behavior, not those exact age/class values.
8. **Test status conflict:** `test_cases.md` and `ai_audit.md` differ on pass/fail/not-run outcomes. These are planning artifacts, not evidence of an existing application.
9. **Photo persistence:** LocalStorage has limited browser quota. Large or many photos may make writes fail. Item count and photo capacity need an explicit product decision or MVP limit.
10. **No design source:** There are no wireframes or visual specifications. The plan assumes a simple catalog-first layout.

## 7. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| LocalStorage quota or disabled storage | Items or photos fail to save | Validate data before write, catch quota/security exceptions, show a clear error, and keep a small photo limit |
| Storing photos as data URLs | Quota exhausted; privacy concern | Enforce 2 MB, resize where feasible, and warn that photos are stored only in the current browser |
| Client-side role bypass | Moderator controls are not secure | Document prototype limitation; do not include real sensitive data |
| Multi-user data is unavailable | Claims between separate devices cannot synchronize | Explicitly scope prototype to one browser/device; do not imply live school-wide coordination |
| Malformed or stale LocalStorage | Render or form failures | Validate parsed objects and provide safe defaults |
| Unsafe HTML from user text | Script injection through innerHTML | Escape text or use DOM text nodes; keep no dynamic HTML from raw input |
| Large catalog | Slow search and page rendering | Start with plain array filtering; document pagination if item count grows |
| Destructive moderator action | Accidental deletion | Confirm delete and allow no silent status rollback |
| Conflicting duplicate records | Unclear source of truth | Treat `requirements.md` and `README.md` as authoritative, and reconcile persona/test duplicates before implementation |

## 8. Clarification needed before implementation

Please confirm or change:

1. Accept JPG/PNG/WebP with a 2 MB maximum, or provide different formats/sizes.
2. Accept local profile/role selection as the MVP interpretation of FR-008, knowing it is not secure authentication.
3. Accept the proposed catalog-first UI and 320 px mobile target without mockups.
4. Confirm whether seed items should be included, or whether the first screen should start empty.
5. Confirm whether edit-item functionality is required before implementation, beyond FR-007.

Until these decisions are approved, implementation should not begin.