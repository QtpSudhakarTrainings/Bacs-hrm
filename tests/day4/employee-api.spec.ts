// tests/day4/employee-api.spec.ts
import { test, expect } from '@playwright/test';
import { uniqueEmployeeId, uniqueLastName } from '../../utils/datagen';

const EMPLOYEES = '/web/index.php/api/v2/pim/employees';

// page.request sends the logged-in session cookie of this test's browser context
test('create, read and delete an employee by API', async ({ page }) => {
  const api = page.request;
  const lastName = uniqueLastName();
  const employeeId = uniqueEmployeeId();

  // 1. Create (POST)
  const created = await api.post(EMPLOYEES, {
    data: { firstName: 'bacs', middleName: '', lastName, employeeId, empPicture: null },
  });
  await expect(created).toBeOK();
  const { data: employee } = await created.json();
  expect(employee).toMatchObject({ firstName: 'bacs', lastName, employeeId });
  const empNumber: number = employee.empNumber;

  // 2. Read (GET with a query parameter)
  const found = await api.get(EMPLOYEES, { params: { nameOrId: employeeId } });
  expect(found.status()).toBe(200);
  const list = await found.json();
  expect(list.meta.total).toBe(1);
  expect(list.data[0].lastName).toBe(lastName);

  // 3. Delete (DELETE with a body)
  const deleted = await api.delete(EMPLOYEES, { data: { ids: [empNumber] } });
  await expect(deleted).toBeOK();

  // 4. It is gone
  const after = await api.get(EMPLOYEES, { params: { nameOrId: employeeId } });
  expect((await after.json()).meta.total).toBe(0);
});

test('the UI sends a POST when we save a new employee', async ({ page }) => {
  const lastName = uniqueLastName();

  await page.goto('/web/index.php/pim/addEmployee');
  await page.getByRole('textbox', { name: 'First Name' }).fill('bacs');
  await page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
  await page.locator("//label[text()='Employee Id']/../..//input").fill(uniqueEmployeeId());

  // Start waiting before the click that sends the request
  const responsePromise = page.waitForResponse(
    (r) => r.url().endsWith('/api/v2/pim/employees') && r.request().method() === 'POST',
  );
  await page.getByRole('button', { name: 'Save' }).click();
  const response = await responsePromise;

  expect(response.status()).toBe(200);
  expect((await response.json()).data.lastName).toBe(lastName);
  await expect(page.getByRole('heading', { name: 'Personal Details' })).toBeVisible();
});
