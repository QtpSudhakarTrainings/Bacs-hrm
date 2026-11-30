// fixtures/basetest.ts — the base test every Day 5 spec imports
import { test as base, expect } from '@playwright/test';
import { LoginPage, DashboardPage, PIMPage, AddEmployeePage, PersonalDetailsPage } from '../pages';

type AppPages = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  pimPage: PIMPage;
  addEmployeePage: AddEmployeePage;
  personalDetailsPage: PersonalDetailsPage;
};

type AppData = {
  adminCreds: { username: string; password: string };
};

export const test = base.extend<{ App: AppPages; AppData: AppData }>({
  // Every page object, ready to use: App.loginPage, App.pimPage, ...
  App: async ({ page }, use) => {
    await use({
      loginPage: new LoginPage(page),
      dashboardPage: new DashboardPage(page),
      pimPage: new PIMPage(page),
      addEmployeePage: new AddEmployeePage(page),
      personalDetailsPage: new PersonalDetailsPage(page),
    });
  },

  // Test data that does not belong in the code: the login comes from .env
  AppData: async ({}, use) => {
    await use({
      adminCreds: {
        username: process.env.HRM_USERNAME!,
        password: process.env.HRM_PASSWORD!,
      },
    });
  },
});

export { expect };
