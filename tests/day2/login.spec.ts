// tests/day2/login.spec.ts
import { test, expect } from '@playwright/test';

// The login comes from .env, never from the code
const username = process.env.HRM_USERNAME!;
const password = process.env.HRM_PASSWORD!;

// From Day 4 the project starts every test already logged in.
// These tests are about the login screen, so they start with an empty session.
test.use({ storageState: { cookies: [], origins: [] } });

test('HRM login page loads', async ({ page }) => {
  await page.goto('/web/index.php/auth/login');

  await expect(page).toHaveTitle(/OrangeHRM/);
  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
});

test('valid login opens the Dashboard', async ({ page }) => {
  await page.goto('/web/index.php/auth/login');

  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  await expect(page).toHaveURL(/dashboard/);
});

// Extend it (Day 2)
test('wrong password shows Invalid credentials', async ({ page }) => {
  await page.goto('/web/index.php/auth/login');

  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Password').fill('wrong-password');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Invalid credentials')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
});
