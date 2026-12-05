# Class Register — Playwright Automation Test Summary

## 1. Project Overview

This project demonstrates automated UI testing of the Class Register web application using Playwright and TypeScript.

The automation suite covers homepage navigation, student management, form validation, attendance management, filtering, and data persistence.

**Application Under Test:** https://class-register-gamma.vercel.app/

**Testing Tool:** Playwright

**Programming Language:** TypeScript

**Browser:** Chromium

**Test Framework:** Playwright Test

**Execution Date:** December 5, 2026

## 2. Test Objectives

The main objectives of this project were to:

- Automate important Class Register workflows.
- Verify page navigation and interface elements.
- Validate student management functionality.
- Prevent invalid and duplicate student records.
- Verify attendance filtering and class selection.
- Check that attendance changes persist after reloading.
- Generate automated test execution reports.

## 3. Test Execution Summary

| Metric | Result |
|---|---:|
| Total Automated Test Cases | 10 |
| Passed | 10 |
| Failed | 0 |
| Pass Rate | 100% |
| Browser | Chromium |
| Total Execution Time | 7.8 seconds |

**Execution Result:** All 10 automated tests passed in the documented Chromium test run.

## 4. Test Case Results

| Test ID | Test Scenario | Status |
|---|---|---|
| TC-AUTO-001 | Homepage loads successfully | Pass |
| TC-AUTO-002 | Students page opens successfully | Pass |
| TC-AUTO-003 | Empty student form validation | Pass |
| TC-AUTO-004 | Add a new student successfully | Pass |
| TC-AUTO-005 | Prevent duplicate student ID | Pass |
| TC-AUTO-006 | Attendance page opens successfully | Pass |
| TC-AUTO-007 | Switch between classes | Pass |
| TC-AUTO-008 | Search students in attendance register | Pass |
| TC-AUTO-009 | Filter attendance by status | Pass |
| TC-AUTO-010 | Attendance status persists after reload | Pass |

## 5. Module Coverage

| Module | Test Cases | Passed |
|---|---:|---:|
| Overview | 1 | 1 |
| Students | 4 | 4 |
| Attendance | 5 | 5 |
| **Total** | **10** | **10** |

## 6. Key Testing Results

### Homepage and Navigation

**TC-AUTO-001 and TC-AUTO-002**

- Verified that the homepage returned HTTP 200.
- Confirmed that the main homepage heading was visible.
- Verified successful navigation to the Students section.
- Confirmed that student management controls were displayed.

**Result:** Both tests passed.

### Student Management

**TC-AUTO-003, TC-AUTO-004, and TC-AUTO-005**

- Verified that submitting an empty student form did not create a new student.
- Successfully added a student using a valid ID and name.
- Confirmed that the new student appeared in the Manage Students table.
- Verified that submitting an existing student ID did not create a duplicate record.

**Result:** All three tests passed.

### Attendance Navigation and Class Selection

**TC-AUTO-006 and TC-AUTO-007**

- Verified successful navigation to the Attendance section.
- Confirmed the attendance register and date control were visible.
- Tested switching between Class A and Class B.
- Verified that the selected class and displayed class information updated correctly.

**Result:** Both tests passed.

### Student Search and Attendance Filtering

**TC-AUTO-008 and TC-AUTO-009**

- Verified searching for an existing student by ID.
- Confirmed that an invalid student ID displayed a no-results message.
- Verified that clearing the search restored the student roster.
- Tested the Present and Unmarked attendance filters.
- Confirmed that selecting All restored the full roster.

**Result:** Both tests passed.

### Attendance Data Persistence

**TC-AUTO-010**

- Selected an existing student.
- Changed the attendance status to Late.
- Reloaded the application.
- Verified that the same student retained the Late status.

**Result:** The test passed.

## 7. Defect Summary

| Defect Status | Count |
|---|---:|
| Confirmed Application Defects | 0 |
| Failed Tests in Final Run | 0 |

During test development, TC-AUTO-004 initially failed because its locator matched student rows in more than one table.

The test locator was refined to target the Manage Students table specifically.

After correction, TC-AUTO-004 passed.

This was a test automation locator issue, not a confirmed application defect.

## 8. Test Evidence

The automated test suite was executed using the Playwright Test Runner.

The HTML report confirmed:

- 10 total tests.
- 10 passed.
- 0 failed.
- Chromium browser.
- 7.8 seconds total execution time.

**Screenshot Evidence:**

`Screenshots/Playwright-Test-Results.png`

**Automated Test Script:**

`tests/class-register.spec.ts`

**Test Case Documentation:**

`02-Automation-Test-Cases.xlsx`

## 9. Testing Limitations

- Testing was performed using Chromium only.
- Firefox and WebKit were not included in the documented execution.
- The suite covers 10 selected functional scenarios rather than every application feature.
- The empty student form test verifies that no new record is created but does not assert a specific validation message.
- Attendance persistence was verified within the Playwright browser context.
- Performance, load, accessibility, and security testing were outside the scope of this project.
- The reported pass rate represents the documented execution run and does not guarantee identical results across all environments.

## 10. Skills Demonstrated

- Playwright automation testing
- TypeScript test scripting
- Browser automation
- Element locators and assertions
- UI functional testing
- Form validation testing
- Positive and negative testing
- Test debugging and locator refinement
- Data persistence verification
- Automated test execution reporting
- Test documentation

## 11. Conclusion

The Class Register Playwright Automation project successfully completed 10 automated UI test cases covering homepage navigation, student management, attendance management, search functionality, filtering, and data persistence.

All 10 tests passed in the documented Chromium execution, with no confirmed application defects.

This project demonstrates practical experience in writing, executing, debugging, and documenting automated UI tests using Playwright and TypeScript.

---

**Project:** Class Register — Playwright Automation QA

**Test Cases:** TC-AUTO-001 to TC-AUTO-010

**Execution Status:** 10 Passed, 0 Failed

**Prepared by:** Ei Thazin Khine

**Date:** December 5, 2026