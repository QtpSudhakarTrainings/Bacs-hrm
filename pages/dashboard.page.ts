// pages/dashboard.page.ts
import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class DashboardPage extends BasePage {
  private hdrDashboard: Locator;
  private lnkPIM: Locator;
  private lnkAdmin: Locator;

  constructor(page: Page) {
    super(page);
    this.hdrDashboard = page.getByRole('heading', { name: 'Dashboard' }).describe('Dashboard header');
    this.lnkPIM = page.getByRole('link', { name: 'PIM' }).describe('PIM link');
    this.lnkAdmin = page.getByRole('link', { name: 'Admin' }).describe('Admin link');
  }

  async open() {
    await this.navigateTo('/web/index.php/dashboard/index');
  }

  async verifyDashboardDisplayed() {
    await expect(this.hdrDashboard).toBeVisible();
    console.log('Dashboard is displayed');
  }

  async clickOnPIMLink() {
    await this.lnkPIM.click();
    console.log(`Clicked on ${this.lnkPIM.description()}`);
  }

  async clickOnAdminLink() {
    await this.lnkAdmin.click();
    console.log(`Clicked on ${this.lnkAdmin.description()}`);
  }
}
