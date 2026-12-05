import { test, expect } from '@playwright/test';

test('TC-AUTO-001 - Homepage loads successfully', async ({ page }) => {
  // Open the Class Register website
  const response = await page.goto(
    'https://class-register-gamma.vercel.app/'
  );

  expect(response?.status()).toBe(200);

  await expect(
    page.getByRole('heading', { name: "Today’s overview" })
  ).toBeVisible();
});


test('TC-AUTO-002 - Students page opens successfully', async ({ page }) => {
  await page.goto('https://class-register-gamma.vercel.app/');

  await page.getByText('Students', { exact: true }).click();

  // Verify the student management section
  await expect(
    page.getByRole('heading', { name: 'Manage students' })
  ).toBeVisible();

  // Verify the Add student button
  await expect(
    page.getByRole('button', { name: 'Add student' })
  ).toBeVisible();
});


test('TC-AUTO-003 - Empty student form validation', async ({ page }) => {
  // Open Class Register
  await page.goto('https://class-register-gamma.vercel.app/');

  // Navigate to Students
  await page.getByText('Students', { exact: true }).click();

  // Verify student management section is visible
  await expect(
    page.getByRole('heading', { name: 'Manage students' })
  ).toBeVisible();

  // Record the number of student rows before submitting
  const rows = page.locator('table tbody tr');
  const countBefore = await rows.count();

  // Click Add student without entering any information
  await page.getByRole('button', { name: 'Add student' }).click();

  // Verify no new student was added
  await expect(rows).toHaveCount(countBefore);
});



test('TC-AUTO-004 - Add a new student successfully', async ({ page }) => {
  // Open Class Register
  await page.goto('https://class-register-gamma.vercel.app/');

  // Navigate to Students
  await page.getByText('Students', { exact: true }).click();

  // Test student information
  const studentId = 'S9999';
  const studentName = 'Playwright Test Student';

  // Select only the Manage students table
  const studentTable = page.getByRole('table').filter({
    has: page.getByRole('columnheader', {
      name: 'Action',
      exact: true
    })
  });

  // Count existing students in this table
  const rows = studentTable.locator('tbody tr');
  const countBefore = await rows.count();

  // Fill in the student form
  await page.getByLabel('Student ID').fill(studentId);
  await page.getByLabel('Student name').fill(studentName);

  // Add the student
  await page.getByRole('button', { name: 'Add student' }).click();

  // Find the new student in the Manage students table
  const newStudent = rows.filter({ hasText: studentId });

  // Verify exactly one matching student
  await expect(newStudent).toHaveCount(1);

  // Verify the student name
  await expect(newStudent).toContainText(studentName);

  // Verify student count increased by one
  await expect(rows).toHaveCount(countBefore + 1);
});


test('TC-AUTO-005 - Prevent duplicate student ID', async ({ page }) => {
  // Open Class Register
  await page.goto('https://class-register-gamma.vercel.app/');

  // Navigate to Students
  await page.getByText('Students', { exact: true }).click();

  // Select the Manage students table
  const studentTable = page.getByRole('table').filter({
    has: page.getByRole('columnheader', {
      name: 'Action',
      exact: true
    })
  });

  const rows = studentTable.locator('tbody tr');

  // Use an existing student ID
  const studentId = 'S001';

  // Confirm the existing student is present
  await expect(
    rows.filter({ hasText: studentId })
  ).toHaveCount(1);

  // Count students before the action
  const countBefore = await rows.count();

  // Attempt to add a duplicate student
  await page.getByLabel('Student ID').fill(studentId);
  await page.getByLabel('Student name').fill('Duplicate Test Student');

  await page.getByRole('button', { name: 'Add student' }).click();

  // Verify no extra student was created
  await expect(rows).toHaveCount(countBefore);

  // Verify the original student still exists
  await expect(
    rows.filter({ hasText: studentId })
  ).toHaveCount(1);
});


test('TC-AUTO-006 - Attendance page opens successfully', async ({ page }) => {
  // Open Class Register
  await page.goto('https://class-register-gamma.vercel.app/');

  // Click Attendance in the sidebar
  await page.getByText('Attendance', { exact: true }).click();

  // Verify navigation to the Attendance section
  await expect(page).toHaveURL(/#attendance$/);

  // Verify the attendance register is displayed
  await expect(
    page.getByRole('heading', { name: 'Attendance register' })
  ).toBeVisible();

  // Verify the attendance date control is available
  await expect(
    page.getByRole('button', { name: 'Today', exact: true })
  ).toBeVisible();
});


test('TC-AUTO-007 - Switch between classes', async ({ page }) => {
  // Open Class Register
  await page.goto('https://class-register-gamma.vercel.app/');

  // Navigate to Attendance
  await page.getByText('Attendance', { exact: true }).click();

  // Find the Class dropdown
  const classDropdown = page.getByRole('combobox', {
    name: 'Class',
    exact: true
  });

  // Verify Class A is selected by default
  await expect(classDropdown).toHaveValue('class-a');

  // Select Class B
  await classDropdown.selectOption('class-b');

  // Verify the dropdown changed
  await expect(classDropdown).toHaveValue('class-b');

  // Verify the register displays Class B
  await expect(
    page.locator('#attendance p')
  ).toHaveText('Class B');

  // Switch back to Class A
  await classDropdown.selectOption('class-a');

  // Verify Class A is displayed again
  await expect(
    page.locator('#attendance p')
  ).toHaveText('Class A');
});


test('TC-AUTO-008 - Search students in attendance register', async ({ page }) => {
  // Open Class Register
  await page.goto('https://class-register-gamma.vercel.app/');

  // Navigate to Attendance
  await page.getByText('Attendance', { exact: true }).click();

  // Select the attendance roster
  const rows = page.locator('table.roster-table tbody tr');

  // Confirm that students are available
  const countBefore = await rows.count();
  expect(countBefore).toBeGreaterThan(0);

  // Get an existing student ID
  const studentId = (await rows.first().locator('small').textContent())?.trim();
  expect(studentId).toBeTruthy();

  // Find the search field
  const searchBox = page.getByRole('searchbox', {
    name: 'Search students'
  });

  // Search using the student ID
  await searchBox.fill(studentId!);

  // Verify the matching student is displayed
  await expect(rows).toHaveCount(1);
  await expect(rows.first().locator('small')).toHaveText(studentId!);

  // Search for a nonexistent student
  await searchBox.fill('no-such-student-99999');

  // Verify the empty search message
  await expect(
    page.getByText('No students match your filters.')
  ).toBeVisible();

  // Clear the search
  await searchBox.fill('');

  // Verify the original roster is restored
  await expect(rows).toHaveCount(countBefore);
});


test('TC-AUTO-009 - Filter attendance by status', async ({ page }) => {
  // Open Class Register
  await page.goto('https://class-register-gamma.vercel.app/');

  // Navigate to Attendance
  await page.getByText('Attendance', { exact: true }).click();

  // Locate the attendance roster
  const rows = page.locator('table.roster-table tbody tr');

  // Count all students
  const initialCount = await rows.count();
  expect(initialCount).toBeGreaterThan(1);

  // Mark the first student as Present
  const firstStudentStatus = rows.first().getByRole('combobox');
  await expect(firstStudentStatus).toHaveValue('Unmarked');
  await firstStudentStatus.selectOption('Present');

  // Locate the status filter
  const statusFilter = page.getByRole('combobox', {
    name: 'Filter by status'
  });

  // Filter to Present students
  await statusFilter.selectOption('Present');

  // Verify only the Present student is displayed
  await expect(rows).toHaveCount(1);
  await expect(
    rows.first().getByRole('combobox')
  ).toHaveValue('Present');

  // Filter to Unmarked students
  await statusFilter.selectOption('Unmarked');

  // Verify all remaining students are unmarked
  await expect(rows).toHaveCount(initialCount - 1);

  // Reset filter to All
  await statusFilter.selectOption('All');

  // Verify the full roster is restored
  await expect(rows).toHaveCount(initialCount);
});


test('TC-AUTO-010 - Attendance status persists after reload', async ({ page }) => {
  // Open Class Register
  await page.goto('https://class-register-gamma.vercel.app/');

  // Navigate to Attendance
  await page.getByText('Attendance', { exact: true }).click();

  // Locate the student roster
  const rows = page.locator('table.roster-table tbody tr');

  // Verify at least one student exists
  await expect(rows.first()).toBeVisible();

  // Get the first student's ID
  const studentId = (await rows.first().locator('small').textContent())?.trim();
  expect(studentId).toBeTruthy();

  // Mark the student as Late
  await rows.first().getByRole('combobox').selectOption('Late');

  // Verify the status changed
  await expect(
    rows.first().getByRole('combobox')
  ).toHaveValue('Late');

  // Reload the website
  await page.reload();

  // Return to the Attendance section
  await page.getByText('Attendance', { exact: true }).click();

  // Find the same student
  const studentRow = page.locator('table.roster-table tbody tr')
    .filter({ hasText: studentId! });

  await expect(studentRow).toHaveCount(1);

  // Verify the saved status is still Late
  await expect(
    studentRow.getByRole('combobox')
  ).toHaveValue('Late');
});