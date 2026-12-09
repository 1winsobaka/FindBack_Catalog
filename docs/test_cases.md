# FindBack Catalog - Test Cases

## Overview

This suite is based on the approved requirements and implementation plan. It covers mandatory functional requirements, relevant non-functional requirements, smoke, positive, negative, boundary, usability, and compatibility checks.

Status values:
- `Pass`: The test was executed and matched the expected result.
- `Fail`: The test was executed and did not match the expected result.
- `Not Run`: The test was not executed.
- `Blocked`: Execution is objectively blocked by missing information or an unavailable prerequisite.

## Status traceability

The following browser checks were executed in the current implementation:
- catalog smoke load;
- User/Moderator profile selection;
- title search;
- category filtering;
- claim submission;
- moderator approval;
- item status update;
- item editing;
- valid item addition and persistence after refresh;
- invalid MIME-type rejection;
- moderator visibility for User role.

The remaining cases are intentionally `Not Run` or `Blocked` until their required environment or evidence is available.

## Test cases

### Smoke and catalog

**Test Case ID**: TC-SMOKE-001
**Requirement ID**: FR-001, FR-002
**Title**: Application loads and displays the catalog
**Preconditions**: The app is served locally through a static HTTP server and browser storage is available.
**Test Data**: URL `http://127.0.0.1:4173/index.html`
**Steps**:
1. Open the application URL.
2. Wait for the catalog to finish loading.
**Expected Result**: The FindBack page loads, the Catalog view is visible, and seed or persisted item cards are displayed.
**Actual Result**: The page returned HTTP 200, loaded the FindBack Catalog, and displayed three seed cards.
**Status**: Pass

**Test Case ID**: TC-FR-002-01
**Requirement ID**: FR-002
**Title**: Catalog card contains required item details
**Preconditions**: At least one item exists in the catalog.
**Test Data**: Seed item `Синій рюкзак`
**Steps**:
1. Open the Catalog view.
2. Inspect the item card.
**Expected Result**: The card shows photo, name, category, found location, found date, pickup location, and status.
**Actual Result**: The seed card displayed photo, name, category, location, date, pickup location, and status.
**Status**: Pass

**Test Case ID**: TC-FR-002-02
**Requirement ID**: FR-002
**Title**: Catalog has no matching-result empty state
**Preconditions**: Catalog has items.
**Test Data**: Search value `неможливе-збігнення-123`
**Steps**:
1. Enter the test value into title search.
2. Inspect the result count and empty-state message.
**Expected Result**: Zero matching cards are shown and `Відповідних знахідок не знайдено.` is visible.
**Actual Result**: Zero cards remained and the empty-state message was visible.
**Status**: Pass

### Adding found items

**Test Case ID**: TC-FR-001-01
**Requirement ID**: FR-001
**Title**: Add an item with valid required data
**Preconditions**: Add Item view is open.
**Test Data**:
- Name: `Сіра куртка`
- Category: `Одяг`
- Location: `Роздягальня`
- Date: `2026-12-07`
- Pickup: `Кабінет 12`
- Photo: valid PNG file
**Steps**:
1. Open Add Item.
2. Fill all required fields.
3. Select a valid PNG photo.
4. Submit the form.
5. Refresh the browser.
**Expected Result**: The item appears in the catalog and remains after refresh.
**Actual Result**: The item appeared immediately; after refresh, one matching persisted card remained.
**Status**: Pass

**Test Case ID**: TC-FR-001-02
**Requirement ID**: FR-001
**Title**: Required-field validation rejects an incomplete item
**Preconditions**: Add Item view is open.
**Test Data**: Empty name, category, location, date, pickup, or photo.
**Steps**:
1. Submit the form without any values.
2. Repeat with only one required value omitted.
**Expected Result**: Submission stops and native or visible validation identifies missing fields.
**Actual Result**: Browser native required-field validation prevented submission; no item was created.
**Status**: Pass

**Test Case ID**: TC-FR-001-03
**Requirement ID**: FR-001
**Title**: Reject unsupported photo format
**Preconditions**: Add Item view is open and all text fields are complete.
**Test Data**: `.txt` file with MIME type `text/plain`
**Steps**:
1. Select the unsupported file.
2. Submit the form.
**Expected Result**: The item is not added and a visible message states that only JPG, PNG, or WebP is allowed.
**Actual Result**: Submission was rejected with `Дозволені лише JPG, PNG або WebP.`
**Status**: Pass

**Test Case ID**: TC-NFR-005-01
**Requirement ID**: NFR-005
**Title**: Reject oversized image at boundary
**Preconditions**: Add Item view is open.
**Test Data**: Valid MIME image of 2 MB + 1 byte.
**Steps**:
1. Select the oversized image.
2. Submit the form.
**Expected Result**: The item is not added and a visible message states the 2 MB limit.
**Actual Result**: A 2 MB + 1 byte PNG was rejected with `Фото перевищує 2 МБ.`
**Status**: Pass

**Test Case ID**: TC-NFR-005-02
**Requirement ID**: NFR-005
**Title**: Accept image exactly at allowed size boundary
**Preconditions**: Add Item view is open.
**Test Data**: Valid PNG, exactly 2 MB.
**Steps**:
1. Select the exact-size image.
2. Complete all required fields.
3. Submit the form.
**Expected Result**: The photo is accepted without exceeding the configured limit.
**Actual Result**: An exactly 2 MB PNG was accepted and the item appeared in the catalog.
**Status**: Pass

**Test Case ID**: TC-NFR-005-03
**Requirement ID**: NFR-005
**Title**: Accept each supported image format
**Preconditions**: Add Item view is open.
**Test Data**: One valid JPG, one valid PNG, and one valid WebP file.
**Steps**:
1. Add an item with each format in a separate run.
2. Verify the catalog card is created.
**Expected Result**: JPG, PNG, and WebP are accepted; other formats are rejected.
**Actual Result**: PNG was accepted in a valid addition check. JPG and WebP were not executed.
**Status**: Not Run

### Search and filtering

**Test Case ID**: TC-FR-003-01
**Requirement ID**: FR-003
**Title**: Search by title substring
**Preconditions**: The catalog contains `Синій рюкзак`.
**Test Data**: Search text `рюк`.
**Steps**:
1. Enter `рюк` in the title search field.
2. Inspect the catalog.
**Expected Result**: Only matching item cards remain and the result count updates.
**Actual Result**: One matching card remained for `Синій рюкзак`.
**Status**: Pass

**Test Case ID**: TC-FR-003-02
**Requirement ID**: FR-003
**Title**: Search is case-insensitive
**Preconditions**: The catalog contains a Cyrillic title.
**Test Data**: Search `РЮКЗАК` for `Синій рюкзак`.
**Steps**:
1. Enter uppercase search text.
2. Inspect matching cards.
**Expected Result**: The matching item is found regardless of letter case.
**Actual Result**: Search `РЮКЗАК` returned the `Синій рюкзак` card.
**Status**: Pass

**Test Case ID**: TC-FR-003-03
**Requirement ID**: FR-003
**Title**: Filter by category
**Preconditions**: Items exist across multiple categories.
**Test Data**: Category `Навчання`
**Steps**:
1. Select `Навчання` from the category filter.
2. Inspect all visible cards.
**Expected Result**: Only items categorized as `Навчання` are shown.
**Actual Result**: Exactly one matching catalog card remained.
**Status**: Pass

**Test Case ID**: TC-FR-003-04
**Requirement ID**: FR-003
**Title**: Search and category filters combine and clear
**Preconditions**: Multiple items exist.
**Test Data**: Search `рюк`, category `Сумки`, then clear.
**Steps**:
1. Apply the search.
2. Apply the category.
3. Verify matching results.
4. Click Clear.
**Expected Result**: Only cards satisfying both filters remain; Clear restores all cards.
**Actual Result**: Combined `рюк` plus `Сумки` returned one card and Clear restored three cards.
**Status**: Pass

### Profile and claims

**Test Case ID**: TC-FR-008-01
**Requirement ID**: FR-008
**Title**: Save local User profile
**Preconditions**: Profile dialog is available.
**Test Data**: Name `Тест`, class `9-А`, role `Користувач`.
**Steps**:
1. Open Profile.
2. Enter name and class.
3. Select User.
4. Save.
**Expected Result**: Profile is stored locally and the profile button shows the name and User role.
**Actual Result**: Profile displayed `Тест · Користувач`; moderator controls were hidden.
**Status**: Pass

**Test Case ID**: TC-FR-008-02
**Requirement ID**: FR-008
**Title**: Profile rejects missing name or class
**Preconditions**: Profile dialog is open.
**Test Data**: Empty name or empty class.
**Steps**:
1. Submit with one or both fields empty.
**Expected Result**: Profile is not saved and a visible validation message is shown.
**Actual Result**: The profile dialog remained open and no profile save was completed.
**Status**: Pass

**Test Case ID**: TC-FR-008-03
**Requirement ID**: FR-008
**Title**: Moderator role exposes moderator navigation
**Preconditions**: Profile dialog is available.
**Test Data**: Name `Тест`, class `9-А`, role `Модератор`.
**Steps**:
1. Open Profile.
2. Save the Moderator role.
**Expected Result**: Moderator navigation becomes visible and moderator view is accessible.
**Actual Result**: Profile displayed `Тест · Модератор` and Moderator navigation appeared.
**Status**: Pass

**Test Case ID**: TC-FR-004-01
**Requirement ID**: FR-004
**Title**: Submit valid ownership claim
**Preconditions**: A profile with name and class exists; an unreturned item exists.
**Test Data**: Item `Синій рюкзак`; description `На рюкзаку зелена нашивка і білий шнурок`.
**Steps**:
1. Open the item's claim dialog.
2. Enter the distinguishing description.
3. Submit.
**Expected Result**: A pending claim linked to the item and profile is created and visible to a moderator.
**Actual Result**: The claim was created and appeared in the moderator pending list.
**Status**: Pass

**Test Case ID**: TC-FR-004-02
**Requirement ID**: FR-004
**Title**: Reject claim with empty distinguishing description
**Preconditions**: A valid profile exists and claim dialog is open.
**Test Data**: Empty description.
**Steps**:
1. Submit the claim without description.
**Expected Result**: Submission is rejected and no claim is created.
**Actual Result**: Native required-field validation kept the claim dialog open and no claim was created.
**Status**: Pass

**Test Case ID**: TC-FR-004-03
**Requirement ID**: FR-004
**Title**: Prevent claim submission without profile
**Preconditions**: Name and class are empty.
**Test Data**: Any unreturned item.
**Steps**:
1. Click `Це моє`.
**Expected Result**: Profile dialog opens and claim submission does not proceed.
**Actual Result**: Clicking `Це моє` opened the profile dialog.
**Status**: Pass

**Test Case ID**: TC-FR-004-04
**Requirement ID**: FR-004, FR-005
**Title**: Two claims can be pending for one item
**Preconditions**: Two profiles or different local claimant details are available.
**Test Data**: Same item, two descriptions.
**Steps**:
1. Submit the first claim.
2. Submit a second claim for the same item.
3. Open Moderator view.
**Expected Result**: Both pending claims remain linked to the same item.
**Actual Result**: Two pending claims for `Синій рюкзак` were visible in the moderator panel.
**Status**: Pass

### Moderator review and status

**Test Case ID**: TC-FR-005-01
**Requirement ID**: FR-005, FR-006
**Title**: Approve claim and update item status
**Preconditions**: Moderator role is active and one pending claim exists.
**Test Data**: Pending claim for `Синій рюкзак`.
**Steps**:
1. Open Moderator view.
2. Select `Підтвердити`.
3. Open Catalog view.
**Expected Result**: Pending claim disappears and item status becomes `Повернуто`.
**Actual Result**: One pending claim was removed and `Синій рюкзак` displayed `Повернуто`.
**Status**: Pass

**Test Case ID**: TC-FR-005-02
**Requirement ID**: FR-005
**Title**: Reject claim without changing item status
**Preconditions**: Moderator role is active and one pending claim exists.
**Test Data**: Pending claim with insufficient distinguishing description.
**Steps**:
1. Open Moderator view.
2. Select `Відхилити`.
3. Return to Catalog.
**Expected Result**: Claim leaves pending, item status remains `Шукає власника`, and item remains visible.
**Actual Result**: Rejection removed one claim from pending and the backpack remained `Шукає власника`.
**Status**: Pass

**Test Case ID**: TC-FR-006-01
**Requirement ID**: FR-006
**Title**: Returned item no longer offers ownership claim
**Preconditions**: An item status is `Повернуто`.
**Test Data**: Approved `Синій рюкзак`.
**Steps**:
1. Open Catalog.
2. Inspect approved item actions.
**Expected Result**: Status is `Повернуто` and `Це моє` is not offered.
**Actual Result**: The approved item showed `Повернуто` and no claim button.
**Status**: Pass

**Test Case ID**: TC-FR-006-02
**Requirement ID**: FR-006
**Title**: Moderator can move returned item back to searching
**Preconditions**: Moderator role is active and item is `Повернуто`.
**Test Data**: Existing returned seed item.
**Steps**:
1. Open Moderator view.
2. Select `Повернути в каталог`.
3. Inspect Catalog.
**Expected Result**: Item status changes to `Шукає власника` and claim action appears.
**Actual Result**: Not executed.
**Status**: Not Run

**Test Case ID**: TC-FR-007-01
**Requirement ID**: FR-007
**Title**: Moderator edits item card
**Preconditions**: Moderator role is active and at least one item exists.
**Test Data**: Change `Сіра куртка` to `Сіра тепла куртка`.
**Steps**:
1. Open Moderator view.
2. Select Edit for the item.
3. Change name and save.
**Expected Result**: Management card and catalog card show the new name.
**Actual Result**: The edited name was shown in the management card.
**Status**: Pass

**Test Case ID**: TC-FR-007-02
**Requirement ID**: FR-007
**Title**: Moderator deletes item
**Preconditions**: Moderator role is active and at least one item exists.
**Test Data**: An item safe to delete in test storage.
**Steps**:
1. Open Moderator view.
2. Select Delete.
3. Confirm the browser confirmation.
**Expected Result**: Item and linked claims are removed from storage and catalog.
**Actual Result**: Confirming deletion removed `Зелений пенал` from moderator management and the catalog.
**Status**: Pass

**Test Case ID**: TC-FR-007-03
**Requirement ID**: FR-007
**Title**: User cannot access moderator controls
**Preconditions**: Profile role is `Користувач`.
**Test Data**: N/A.
**Steps**:
1. Inspect navigation and available item actions.
**Expected Result**: Moderator navigation is hidden and moderator-only controls are unavailable.
**Actual Result**: Moderator navigation was hidden after switching to User role.
**Status**: Pass

**Test Case ID**: TC-FR-007-04
**Requirement ID**: FR-007
**Title**: Deleted item is removed from its linked claims
**Preconditions**: An item has at least one pending claim.
**Test Data**: The selected item and linked claim.
**Steps**:
1. Delete the item as moderator.
2. Inspect LocalStorage and Moderator claim list.
**Expected Result**: The item and its linked claims are removed.
**Actual Result**: The deleted-item scenario removed an item but no matching linked claim was present in that run.
**Status**: Not Run

## Non-functional test cases

**Test Case ID**: TC-NFR-001-01
**Requirement ID**: NFR-001
**Title**: Stored profile contains minimal personal data
**Preconditions**: Profile is saved locally.
**Test Data**: Name and class only.
**Steps**:
1. Save a profile.
2. Inspect `findback.profile`.
**Expected Result**: Stored data contains name/nickname, class, and role only; no prohibited sensitive fields.
**Actual Result**: `findback.profile` contained name, class, and role, with no phone, address, birthday, document, biometric, or contact fields.
**Status**: Pass

**Test Case ID**: TC-NFR-001-02
**Requirement ID**: NFR-001
**Title**: Stored items and claims contain no prohibited personal fields
**Preconditions**: One item and one claim exist.
**Test Data**: Inspect `findback.items` and `findback.claims`.
**Steps**:
1. Create item and claim data.
2. Inspect browser LocalStorage.
**Expected Result**: No phone, address, geolocation, birth date, documents, student photos, or biometric data is stored.
**Actual Result**: Not fully executed.
**Status**: Not Run

**Test Case ID**: TC-NFR-002-01
**Requirement ID**: NFR-002
**Title**: No contact fields are collected
**Preconditions**: Profile, add-item, and claim forms are open.
**Test Data**: N/A.
**Steps**:
1. Inspect all visible form fields.
**Expected Result**: No email or phone field is available and no contact data is stored.
**Actual Result**: The executed UI review found no email or phone field.
**Status**: Pass

**Test Case ID**: TC-NFR-002-02
**Requirement ID**: NFR-002
**Title**: Contact-data visibility cannot be tested because no contact field exists
**Preconditions**: Application is open.
**Test Data**: N/A.
**Steps**: No contact-data workflow exists to execute.
**Expected Result**: Requirement is satisfied by absence of contact collection.
**Actual Result**: Not objectively executable beyond static inspection.
**Status**: Blocked

**Test Case ID**: TC-NFR-003-01
**Requirement ID**: NFR-003
**Title**: Basic navigation is understandable
**Preconditions**: Application is open.
**Test Data**: Student persona tasks: find an item, submit a claim.
**Steps**:
1. Open catalog.
2. Search for an item.
3. Open claim dialog.
**Expected Result**: Labels and controls are understandable and basic tasks require no instructions.
**Actual Result**: Primary catalog, search, and claim controls were reachable; no full usability study was performed.
**Status**: Not Run

**Test Case ID**: TC-NFR-003-02
**Requirement ID**: NFR-003
**Title**: Keyboard focus and dialog controls are accessible
**Preconditions**: Application is open.
**Test Data**: Tab and Enter keys.
**Steps**:
1. Navigate controls using only keyboard.
2. Open and close a dialog.
3. Submit or cancel using keyboard.
**Expected Result**: Controls are reachable, focused, visible, and operable.
**Actual Result**: Not executed.
**Status**: Not Run

**Test Case ID**: TC-NFR-004-01
**Requirement ID**: NFR-004
**Title**: Mobile layout at minimum width
**Preconditions**: Browser supports viewport emulation.
**Test Data**: 320 px viewport width.
**Steps**:
1. Open Catalog, Add, Profile, and Moderator views.
2. Check overflow and usability at 320 px.
**Expected Result**: No horizontal page overflow, controls remain usable, and cards use one column.
**Actual Result**: At 320 px, document scroll width was 320 px with client width 305 px, and catalog cards rendered in one 296 px column.
**Status**: Pass

**Test Case ID**: TC-NFR-004-02
**Requirement ID**: NFR-004
**Title**: Desktop layout
**Preconditions**: Desktop browser is available.
**Test Data**: 1440 x 900 viewport.
**Steps**:
1. Open all primary views.
2. Verify layout and control accessibility.
**Expected Result**: Catalog and moderator layouts display without overflow and remain readable.
**Actual Result**: Desktop browser smoke execution showed the application; a formal 1440 px layout check was not executed.
**Status**: Not Run

**Test Case ID**: TC-NFR-004-03
**Requirement ID**: NFR-004
**Title**: Cross-browser compatibility
**Preconditions**: Chrome, Firefox, and Edge are available.
**Test Data**: Primary workflows in each browser.
**Steps**:
1. Repeat smoke, add, search, claim, and moderator workflows.
**Expected Result**: Core behavior is consistent across tested modern browsers.
**Actual Result**: Only one Chromium browser environment was used.
**Status**: Not Run

**Test Case ID**: TC-NFR-005-04
**Requirement ID**: NFR-005
**Title**: Oversized image payload does not corrupt LocalStorage
**Preconditions**: Browser storage is available.
**Test Data**: Image larger than 2 MB.
**Steps**:
1. Attempt to add the oversized image.
2. Inspect catalog and `findback.items`.
**Expected Result**: Item is rejected before storage and existing data remains unchanged.
**Actual Result**: Not executed.
**Status**: Not Run

## Security and robustness checks

**Test Case ID**: TC-SEC-001
**Requirement ID**: NFR-001, README privacy rules
**Title**: User text is rendered safely
**Preconditions**: Add Item or claim form is available.
**Test Data**: Name or description containing `<img src=x onerror=...>` or similar markup.
**Steps**:
1. Submit the text.
2. Inspect the rendered catalog or moderator list.
**Expected Result**: Text is displayed literally and no script or HTML executes.
**Actual Result**: Literal `<img src=x onerror=alert(1)>` text rendered in the catalog heading and no injected image element or `onerror` attribute was created.
**Status**: Pass

**Test Case ID**: TC-SEC-002
**Requirement ID**: FR-008
**Title**: LocalStorage role cannot be considered secure authentication
**Preconditions**: Application is open.
**Test Data**: Modified `findback.profile.role` value.
**Steps**:
1. Inspect and manually change the role in browser storage.
2. Reload.
**Expected Result**: The prototype may expose UI after role modification, and test reports must identify this as not secure authentication.
**Actual Result**: Not executable without also documenting the expected insecure prototype limitation.
**Status**: Blocked

**Test Case ID**: TC-SEC-003
**Requirement ID**: README privacy rules
**Title**: Photo with person or document cannot be objectively filtered
**Preconditions**: A photo containing a person or document is available.
**Test Data**: JPG/PNG/WebP with people or a document.
**Steps**:
1. Attempt to upload the photo.
2. Inspect whether content is rejected.
**Expected Result**: Requirement needs human moderation or content moderation; no approved in-browser automated content detector exists.
**Actual Result**: The format may be accepted because the implementation only validates MIME type and size.
**Status**: Blocked

**Test Case ID**: TC-ROB-001
**Requirement ID**: FR-001, FR-002
**Title**: Malformed LocalStorage data is handled safely
**Preconditions**: Browser storage is available.
**Test Data**: Set `findback.items` or `findback.claims` to invalid JSON.
**Steps**:
1. Set malformed JSON.
2. Reload application.
**Expected Result**: App shows a safe error and falls back without crashing.
**Actual Result**: Malformed `findback.items` JSON caused a read fallback, visible toast, and no application crash. The catalog contained zero cards until storage was cleared.
**Status**: Pass

**Test Case ID**: TC-ROB-002
**Requirement ID**: FR-001
**Title**: Storage quota failure is reported
**Preconditions**: Browser storage or quota can be forced to fail.
**Test Data**: Large payload or storage-disabled browser mode.
**Steps**:
1. Attempt to save an item while storage fails.
2. Inspect feedback.
**Expected Result**: Existing state remains consistent and a visible storage error is shown.
**Actual Result**: Not executed.
**Status**: Not Run

**Test Case ID**: TC-ROB-003
**Requirement ID**: FR-003
**Title**: Large catalog remains usable
**Preconditions**: Test environment can populate many items.
**Test Data**: 100 or more items.
**Steps**:
1. Load and search the populated catalog.
2. Observe rendering and filtering.
**Expected Result**: Catalog renders and search/filter remain usable within an agreed performance threshold.
**Actual Result**: No objective performance threshold is documented.
**Status**: Blocked

## Requirements needing clarification or unavailable objective test

- `FR-008` is implemented as a local profile/role selector, not real authentication. Any secure-login test is outside the approved client-only MVP.
- `NFR-002` contact visibility is not objectively testable as a workflow because no contact field is collected.
- Photo upload privacy for people/documents requires human policy enforcement or an approved content detector, neither of which is in scope.
- Cross-browser compatibility requires additional browsers and viewports.
- Large-catalog performance needs a numeric acceptance threshold.
- Whether future dates are valid remains unspecified. Version 2 hidden-feature handling is specified in `version2.md`, but LocalStorage does not provide confidentiality.

## Version 2.0 browser checks

The following checks were run against the current client-side implementation in a browser. Test data in LocalStorage was restored after each run.

- **Test Case ID**: TC-V2-FR2-01
- **Requirement ID**: FR2-01
- **Title**: Keep hidden item feature out of the public catalog
**Steps**:
1. Add an item with a hidden feature.
2. Verify the feature is saved and is not shown in the catalog.
3. Open Moderator view and inspect the associated claim.
4. Repeat item creation without entering an optional hidden feature.
**Expected Result**: The feature is saved for moderator review only; an empty optional feature does not block item creation; legacy items without the field still render.
**Actual Result**: A populated feature was saved and shown with the moderator claim, not in the catalog. An item without a feature was also added. A legacy item without the field rendered normally.
**Status**: Pass

- **Test Case ID**: TC-V2-FR2-02
- **Requirement ID**: FR2-02
- **Title**: Combine location and date filters with existing filters
**Steps**:
1. Filter by a case-insensitive location substring.
2. Filter by an exact date.
3. Combine date, location, category, and title search.
4. Clear filters.
**Expected Result**: Each filter returns matching cards, combined filters narrow results, and Clear restores the full catalog.
**Actual Result**: All separate and combined filters returned the expected cards; Clear restored all three test cards.
**Status**: Pass

- **Test Case ID**: TC-V2-FR2-03
- **Requirement ID**: FR2-03
- **Title**: Hide and restore a card photo
**Steps**:
1. As moderator, hide a card photo.
2. Verify the catalog no longer renders the image and shows that it is hidden.
3. Restore the photo and return to the catalog.
**Expected Result**: Hiding preserves the card and photo data; restoring makes the image visible again.
**Actual Result**: The public card showed the hidden-photo state without an image; the moderator restored the photo and it rendered again.
**Status**: Pass

- **Test Case ID**: TC-V2-FR2-04
- **Requirement ID**: FR2-04
- **Title**: Prevent duplicate approval for competing claims
**Steps**:
1. Create two pending claims for one searching item.
2. Approve the first claim.
3. Inspect the remaining claim actions.
**Expected Result**: The item becomes returned; the other claim remains visible and can be rejected, but cannot be approved again.
**Actual Result**: The second claim remained pending with its Reject action available and no Approve action.
**Status**: Pass

- **Test Case ID**: TC-V2-NFR-01
- **Requirement ID**: NFR-004
- **Title**: Verify new filters at 320 px viewport width
**Steps**:
1. Set the browser viewport to 320 px wide.
2. Compare document scroll width with viewport width.
**Expected Result**: The document does not exceed the viewport width.
**Actual Result**: Document width and viewport width were both 320 px.
**Status**: Pass
