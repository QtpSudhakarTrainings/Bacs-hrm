// tests/day5/login.pom.spec.ts
import { test } from '../../fixtures/basetest';

test.describe('Login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });   // start logged out

  test('valid login', { tag: '@smoke' }, async ({ App, AppData }) => {
    await App.loginPage.open();
    await App.loginPage.performLogin(AppData.adminCreds.username, AppData.adminCreds.password);
    await App.dashboardPage.verifyDashboardDisplayed();
  });

  test('invalid login', async ({ App }) => {
    await App.loginPage.open();
    await App.loginPage.performLogin('invaliduser', 'invalidpassword');
    await App.loginPage.verifyErrorMessage('Invalid credentials');
  });

  test('logout returns to the login page', async ({ App, AppData }) => {
    await App.loginPage.open();
    await App.loginPage.performLogin(AppData.adminCreds.username, AppData.adminCreds.password);
    await App.dashboardPage.verifyDashboardDisplayed();
    await App.dashboardPage.logout();
    await App.loginPage.verifyLoginPageDisplayed();
  });
});
