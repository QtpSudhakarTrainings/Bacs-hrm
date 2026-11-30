// src/support/hooks.ts
import 'dotenv/config';   // HRM_USERNAME and HRM_PASSWORD from .env
import { BeforeAll, AfterAll, Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, type Browser } from '@playwright/test';
import { LoginPage, DashboardPage, PIMPage, AddEmployeePage, PersonalDetailsPage } from '../../pages';
import type { HrmWorld } from './world';

setDefaultTimeout(60_000);   // the HRM server can be slow to wake up
let browser: Browser;

BeforeAll(async function () {
  browser = await chromium.launch({ headless: process.env.HEADED !== '1' });   // once for the whole run
});

Before(async function (this: HrmWorld) {
  // a fresh, logged-out context for every scenario, like a new incognito window
  this.context = await browser.newContext({ baseURL: process.env.HRM_BASE_URL || 'https://qtpsudhakar-stage-vibetestq-hrm.up.railway.app' });
  this.page = await this.context.newPage();
  this.loginPage = new LoginPage(this.page);
  this.dashboardPage = new DashboardPage(this.page);
  this.pimPage = new PIMPage(this.page);
  this.addEmployeePage = new AddEmployeePage(this.page);
  this.personalDetailsPage = new PersonalDetailsPage(this.page);
});

After(async function (this: HrmWorld, { result }) {
  if (result?.status === Status.FAILED) {
    this.attach(await this.page.screenshot({ fullPage: true }), 'image/png');   // shows in the HTML report
  }
  await this.context.close();
});

AfterAll(async function () {
  await browser.close();
});
