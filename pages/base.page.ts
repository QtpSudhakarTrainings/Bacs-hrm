// pages/base.page.ts — what every HRM screen shares
import { expect, type Locator, type Page } from '@playwright/test';

export class BasePage {
  protected page: Page;          // protected: the page classes that extend BasePage can use it
  protected elmToast: Locator;
  protected imgProfilePicture: Locator;
  protected lnkLogout: Locator;

  constructor(page: Page) {
    this.page = page;
    this.elmToast = page.locator('.oxd-toast').describe('Toast message');
    this.imgProfilePicture = page.getByRole('banner').getByRole('img', { name: 'profile picture' }).describe('Profile picture menu');
    this.lnkLogout = page.getByRole('menuitem', { name: 'Logout' }).describe('Logout link');
  }

  async navigateTo(url: string) {
    await this.page.goto(url);
    console.log(`Navigated to ${url}`);
  }

  async verifyToastMessage(message: string) {
    // several toasts can be on screen at once, so pick the one with our text
    await expect(this.elmToast.filter({ hasText: message }).first()).toBeVisible();
    console.log(`Toast shows: ${message}`);
  }

  async logout() {
    await this.imgProfilePicture.click();
    await this.lnkLogout.click();
    console.log('Logged out');
  }
}
