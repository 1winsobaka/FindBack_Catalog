# Test Cases

## Overview
This document outlines the test cases for the "FindBack Catalog" application. The test cases are based on the approved requirements and cover functional and non-functional requirements. Each test case includes a unique ID, requirement ID, title, preconditions, test data, steps, expected result, actual result, and status.

## Test Case Legend
- **Status**: 
  - `Not Run`: Test has not been executed.
  - `Pass`: Test passed successfully.
  - `Fail`: Test failed.
  - `Blocked`: Test cannot be executed due to unresolved issues.

---

### Test Cases

#### Functional Requirements

**Test Case ID**: TC-FR-001-01  
**Requirement ID**: FR-001  
**Title**: Add an item to the catalog  
**Preconditions**: Application is open, user is on the "Add Item" page.  
**Test Data**:  
- Item Name: "Blue Backpack"  
- Category: "Bags"  
- Location: "Library"  
- Date: "2023-10-25"  
- Pickup Location: "Main Office"  
**Steps**:  
1. Navigate to the "Add Item" page.  
2. Fill in the form with the test data.  
3. Click the "Add Item" button.  
**Expected Result**:  
The item is added to the catalog and displayed on the catalog page.  
**Actual Result**: Not Run  
**Status**: Not Run  

---

**Test Case ID**: TC-FR-002-01  
**Requirement ID**: FR-002  
**Title**: View all items in the catalog  
**Preconditions**: Application is open, catalog contains at least one item.  
**Test Data**: N/A  
**Steps**:  
1. Navigate to the "Catalog" page.  
2. Verify that all items are displayed.  
**Expected Result**:  
All items in the catalog are displayed with their details.  
**Actual Result**: Not Run  
**Status**: Not Run  

---

**Test Case ID**: TC-FR-003-01  
**Requirement ID**: FR-003  
**Title**: Search for an item by name  
**Preconditions**: Application is open, catalog contains items.  
**Test Data**:  
- Search Query: "Blue Backpack"  
**Steps**:  
1. Navigate to the "Catalog" page.  
2. Enter the search query in the search bar.  
3. Click the "Search" button.  
**Expected Result**:  
Only items matching the search query are displayed.  
**Actual Result**: Not Run  
**Status**: Not Run  

---

**Test Case ID**: TC-FR-004-01  
**Requirement ID**: FR-004  
**Title**: Submit a "This is mine" request  
**Preconditions**: Application is open, catalog contains items.  
**Test Data**:  
- Selected Item: "Blue Backpack"  
- User Details: "John Doe, Class 10A"  
**Steps**:  
1. Navigate to the "Catalog" page.  
2. Select an item and click "This is mine."  
3. Fill in the user details and submit the request.  
**Expected Result**:  
The request is sent to the moderator panel for review.  
**Actual Result**: Not Run  
**Status**: Not Run  

---

**Test Case ID**: TC-FR-005-01  
**Requirement ID**: FR-005  
**Title**: Approve an item claim as a moderator  
**Preconditions**: Application is open, moderator is logged in, pending requests exist.  
**Test Data**:  
- Selected Request: "Blue Backpack - John Doe"  
**Steps**:  
1. Navigate to the "Moderator Panel" page.  
2. Select a pending request and click "Approve."  
**Expected Result**:  
The item's status is updated to "Returned," and the request is removed from the pending list.  
**Actual Result**: Not Run  
**Status**: Not Run  

---

#### Non-Functional Requirements

**Test Case ID**: TC-NFR-003-01  
**Requirement ID**: NFR-003  
**Title**: Verify interface simplicity and intuitiveness  
**Preconditions**: Application is open.  
**Test Data**: N/A  
**Steps**:  
1. Navigate through all pages of the application.  
2. Attempt to perform basic tasks (e.g., add an item, search for an item).  
**Expected Result**:  
The interface is simple to navigate, and all tasks can be performed without confusion.  
**Actual Result**: Not Run  
**Status**: Not Run  

---

**Test Case ID**: TC-NFR-004-01  
**Requirement ID**: NFR-004  
**Title**: Verify mobile compatibility  
**Preconditions**: Application is open on a mobile device or emulator.  
**Test Data**: N/A  
**Steps**:  
1. Open the application on a mobile device or emulator.  
2. Navigate through all pages and perform basic tasks.  
**Expected Result**:  
The application is fully functional and displays correctly on mobile devices.  
**Actual Result**: Not Run  
**Status**: Not Run  

---

**Test Case ID**: TC-NFR-005-01  
**Requirement ID**: NFR-005  
**Title**: Verify file format and size restrictions  
**Preconditions**: Application is open, user is on the "Add Item" page.  
**Test Data**:  
- File: "large_image.jpg" (5MB)  
- File: "invalid_file.txt"  
**Steps**:  
1. Attempt to upload the test files in the "Add Item" form.  
**Expected Result**:  
The application rejects files that exceed the size limit or are in unsupported formats.  
**Actual Result**: Not Run  
**Status**: Not Run  

---

## Notes
1. **Unresolved Requirements**: FR-008 (User authentication) cannot be tested as it is not implemented.
2. **Blocked Tests**: File format and size restrictions (NFR-005) require clarification on acceptable formats and size limits.

Let me know if you need further refinements or additional test cases!