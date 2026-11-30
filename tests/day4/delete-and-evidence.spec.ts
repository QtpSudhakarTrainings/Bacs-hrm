// tests/day4/delete-and-evidence.spec.ts
import { test, expect } from '@playwright/test';
import { uniqueEmployeeId, uniqueLastName } from '../../utils/datagen';
import { createEmployee } from '../../utils/hrmApi';

test.describe('Delete and evidence', () => {
  const firstName = 'bacs';
  let lastName: string;
  let employeeId: string;

  test.beforeEach(async ({ page }) => {
    // Arrange by API: much faster than filling the Add Employee form
    lastName = uniqueLastName();
    employeeId = uniqueEmployeeId();
    await createEmployee(page.request, { firstName, lastName, employeeId });

    // We are already logged in (saved session), so we can open the Employee List directly
    await page.goto('/web/index.php/pim/viewEmployeeList');
    await page.locator("//label[text()='Employee Id']/../..//input").fill(employeeId);
    await page.getByRole('button', { name: 'Search' }).click();
    await expect(page.getByText('(1) Record Found')).toBeVisible();
  });

  test('No, Cancel on the delete confirmation keeps the employee', async ({ page }) => {
    const row = page.getByRole('row').filter({ hasText: lastName });
    await row.locator('.bi-trash').click();

    // HRM asks in an HTML modal, not a browser dialog, so normal locators work
    await expect(page.getByText('Are you Sure?')).toBeVisible();
    await page.getByRole('button', { name: 'No, Cancel' }).click();

    await expect(page.getByText('Are you Sure?')).toBeHidden();
    await expect(row).toBeVisible();
  });

  test('Yes, Delete removes the employee', async ({ page }) => {
    const row = page.getByRole('row').filter({ hasText: lastName });
    await row.locator('.bi-trash').click();
    await page.getByRole('button', { name: 'Yes, Delete' }).click();

    await expect(page.getByText('Successfully Deleted')).toBeVisible();
    await expect(row).toHaveCount(0);
  });

  test('Personal Details screenshot is attached to the report', async ({ page }, testInfo) => {
    await page.getByRole('row').filter({ hasText: lastName }).click();   // a row click opens the employee

    const heading = page.getByRole('heading', { name: 'Personal Details' });
    await expect(heading).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Last Name' })).toHaveValue(lastName);

    await testInfo.attach('personal-details', {
      body: await page.screenshot(),
      contentType: 'image/png',
    });
  });
});
