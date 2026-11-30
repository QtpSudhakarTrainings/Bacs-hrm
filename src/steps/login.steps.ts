// src/steps/login.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import type { HrmWorld } from '../support/world';

Given('I am on the HRM login page', async function (this: HrmWorld) {
  await this.loginPage.open();
});

When("I log in with the trainer's account", async function (this: HrmWorld) {
  await this.loginPage.performLogin(process.env.HRM_USERNAME!, process.env.HRM_PASSWORD!);
});

When('I log in as {string} with password {string}', async function (this: HrmWorld, username: string, password: string) {
  await this.loginPage.performLogin(username, password);
});

Then('I see the Dashboard', async function (this: HrmWorld) {
  await this.dashboardPage.verifyDashboardDisplayed();
});

Given('I am logged in to HRM', async function (this: HrmWorld) {
  await this.loginPage.open();
  await this.loginPage.performLogin(process.env.HRM_USERNAME!, process.env.HRM_PASSWORD!);
  await this.dashboardPage.verifyDashboardDisplayed();
});
