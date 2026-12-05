# Class Register — Playwright Automation QA Portfolio

## Project Overview

This project demonstrates automated UI testing of the Class Register web application using Playwright and TypeScript.

I developed 10 automated test cases to validate essential functionality, including page navigation, student management, form validation, attendance management, filtering, and data persistence.

The project includes automated test scripts, documented test cases, execution results, and screenshot evidence.

**Application Under Test:** https://class-register-gamma.vercel.app/

**Testing Framework:** Playwright Test

**Programming Language:** TypeScript

**Browser:** Chromium

**Project Type:** UI Automation Testing Portfolio

## Test Execution Results

| Metric | Result |
|---|---:|
| Total Automated Test Cases | 10 |
| Passed | 10 |
| Failed | 0 |
| Pass Rate | 100% |
| Browser | Chromium |
| Execution Time | 7.8 seconds |
| Execution Date | December 5, 2026 |

All 10 automated tests passed in the documented Chromium execution.

## Automated Test Cases

| Test ID | Test Scenario | Result |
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

## Testing Coverage

### Homepage and Navigation

- Verify successful homepage loading.
- Validate the HTTP response status.
- Check that the main heading is visible.
- Verify navigation to the Students and Attendance sections.

### Student Management

- Validate empty student form submission.
- Add a student with valid information.
- Verify the new student appears in the table.
- Prevent duplicate student IDs.
- Validate student table contents.

### Attendance Management

- Verify the attendance register opens correctly.
- Switch between Class A and Class B.
- Search for students using student IDs.
- Verify empty search results.
- Filter attendance by Present and Unmarked status.
- Restore the complete attendance roster.
- Verify attendance status persistence after page reload.

## Tools and Technologies

| Tool | Purpose |
|---|---|
| Playwright | Automated browser testing |
| TypeScript | Automated test scripts |
| Chromium | Test execution browser |
| Node.js and npm | JavaScript runtime and package management |
| Visual Studio Code | Test development |
| Git and GitHub | Version control and portfolio hosting |
| Microsoft Excel | Test case documentation |

## Project Structure

```text
Class-Register-Playwright-QA/
│
├── tests/
│   ├── class-register.spec.ts
│   └── example.spec.ts
│
├── Screenshots/
│   └── Playwright-Test-Results.png
│
├── 02-Automation-Test-Cases.xlsx
├── 03-Test-Summary.md
├── README.md
├── playwright.config.ts
├── package.json
├── package-lock.json
└── .gitignore
```

The `example.spec.ts` file contains Playwright's installation example tests and is not included in the 10 Class Register test cases.

Generated folders such as `node_modules/`, `test-results/`, and `playwright-report/` are not required in the published repository.

## How to Run the Automated Tests

### Prerequisites

Install the following software:

- [Node.js](https://nodejs.org/)
- [Visual Studio Code](https://code.visualstudio.com/)

### Step 1 — Clone the Repository

Clone this repository from GitHub or download its ZIP file.

Open the project folder in VS Code.

### Step 2 — Install Dependencies

Open the VS Code terminal and run:

```bash
npm install
```

### Step 3 — Install the Chromium Browser

```bash
npx playwright install chromium
```

### Step 4 — Run the Automated Tests

```bash
npx playwright test tests/class-register.spec.ts --project=chromium
```

### Step 5 — Run Tests in Headed Mode

To see the browser during test execution:

```bash
npx playwright test tests/class-register.spec.ts --project=chromium --headed
```

### Step 6 — View the HTML Report

```bash
npx playwright show-report
```

This opens the Playwright HTML report containing individual test results and execution details.

## Test Evidence

The screenshot below shows the results of the completed automation suite.

![Playwright Test Results](Screenshots/Playwright-Test-Results.png)

**Recorded Execution Results:**

- 10 automated tests executed.
- 10 tests passed.
- 0 tests failed.
- Browser: Chromium.
- Total execution time: 7.8 seconds.

## Test Documentation

The project includes the following documentation:

**[Automation Test Cases](02-Automation-Test-Cases.xlsx)**

Contains test IDs, scenarios, preconditions, test steps, expected results, actual results, execution statuses, and evidence references.

**[Test Summary](03-Test-Summary.md)**

Contains execution results, module coverage, key findings, limitations, and a summary of testing activities.

**[Screenshot Evidence](Screenshots/)**

Contains the Playwright HTML report screenshot showing the execution results.

## Debugging Experience

During development, TC-AUTO-004 initially failed because its locator matched more than one student table row.

The locator was improved to target the Manage Students table specifically.

After the correction, the test passed successfully.

This demonstrates practical experience investigating Playwright failures and improving locator reliability.

## Testing Limitations

- Tests were executed using Chromium only.
- Firefox and WebKit testing were not included in the documented results.
- The suite covers 10 selected functional scenarios, not the entire application.
- The empty form test checks that no student is added but does not verify a specific validation message.
- Attendance persistence was verified within an isolated browser context.
- Performance, security, accessibility, and load testing were outside the project scope.
- A 100% pass rate refers to the documented test execution, not complete application coverage.

## Skills Demonstrated

- UI automation testing
- Playwright Test
- TypeScript
- Test case design
- Functional testing
- Positive and negative testing
- Browser navigation
- Element locators and assertions
- Form validation
- Data persistence testing
- Test debugging
- Automated test reporting
- QA documentation

## Conclusion

This project demonstrates my ability to design, implement, execute, and document automated UI tests using Playwright and TypeScript.

The completed suite contains 10 automated test cases covering important Class Register workflows.

All 10 tests passed in the documented Chromium execution.

The project strengthened my practical skills in automated functional testing, test debugging, assertion design, and structured QA documentation.

---

**Prepared by:** Ei Thazin Khine

**Project Type:** Independent QA Automation Portfolio

**Technology:** Playwright, TypeScript, Chromium

**Execution Date:** December 5, 2026