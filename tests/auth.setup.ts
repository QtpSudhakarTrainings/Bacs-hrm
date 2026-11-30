// tests/auth.setup.ts — runs once before the other tests (the "setup" project)
import { test as setup, expect } from '@playwright/test';

const authFile = '.auth/admin.json';

setup('log in to HRM and save the session', async ({ page }) => {
  await page.goto('/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill(process.env.HRM_USERNAME!);
  await page.getByPlaceholder('Password').fill(process.env.HRM_PASSWORD!);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

  // Saves cookies and local storage. Every test in the chromium project starts with them.
  await page.context().storageState({ path: authFile });
});
