// tests/day3/pim.spec.ts
import { test, expect } from '@playwright/test';
import { uniqueEmployeeId, uniqueLastName } from '../../utils/datagen';

const username = process.env.HRM_USERNAME!;
const password = process.env.HRM_PASSWORD!;

test.describe('PIM', () => {
  // Day 3 logs in through the UI before every test. On Day 4 we replace this with a saved session.
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ page }) => {
    await page.goto('/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill(username);
    await page.getByPlaceholder('Password').fill(password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    await page.getByRole('link', { name: 'PIM' }).click();
    await expect(page.getByRole('heading', { name: 'Employee Information' })).toBeVisible();
  });

  test('add a new employee', async ({ page }) => {
    const firstName = 'bacs';
    const lastName = uniqueLastName();
    const employeeId = uniqueEmployeeId();

    await page.getByRole('link', { name: 'Add Employee' }).click();
    await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();

    await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
    // The Employee Id label is not linked to its input, so we start from the label and go up
    await page.locator("//label[text()='Employee Id']/../..//input").fill(employeeId);
    await page.getByRole('button', { name: 'Save' }).click();

    await expect(page.getByText('Successfully Saved')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();
  });

  test('search finds the new employee by Employee Id', async ({ page }) => {
    const firstName = 'bacs';
    const lastName = uniqueLastName();
    const employeeId = uniqueEmployeeId();

    // Arrange: create the employee this test needs
    await page.getByRole('link', { name: 'Add Employee' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
    await page.locator("//label[text()='Employee Id']/../..//input").fill(employeeId);
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();

    // Act: search the Employee List
    await page.getByRole('link', { name: 'Employee List' }).click();
    await page.locator("//label[text()='Employee Id']/../..//input").fill(employeeId);
    await page.getByRole('button', { name: 'Search' }).click();

    // Assert: exactly one row, and it is ours
    await expect(page.getByText('(1) Record Found')).toBeVisible();
    const row = page.getByRole('row').filter({ hasText: lastName });
    await expect(row).toContainText(employeeId);
    await expect(row).toContainText(firstName);
  });

  test('first and last name are required', async ({ page }) => {
    await page.getByRole('link', { name: 'Add Employee' }).click();
    await page.getByRole('button', { name: 'Save' }).click();

    await expect(page.getByText('Required', { exact: true })).toHaveCount(2);
    await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();
  });

  // Extend it (Day 3)
  test('search for an unknown Employee Id finds nothing', async ({ page }) => {
    await page.locator("//label[text()='Employee Id']/../..//input").fill('NOSUCH999');
    await page.getByRole('button', { name: 'Search' }).click();

    await expect(page.getByText('No Records Found').first()).toBeVisible();
  });
});
