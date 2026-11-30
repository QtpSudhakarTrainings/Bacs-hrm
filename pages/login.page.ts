// pages/login.page.ts
import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  private txtUserName: Locator;
  private txtPassword: Locator;
  private btnLogin: Locator;
  private hdrLogin: Locator;
  private elmError: Locator;

  constructor(page: Page) {
    super(page);
    this.txtUserName = page.getByPlaceholder('Username').describe('Username textbox');
    this.txtPassword = page.getByPlaceholder('Password').describe('Password textbox');
    this.btnLogin = page.getByRole('button', { name: 'Login' }).describe('Login button');
    this.hdrLogin = page.getByRole('heading', { name: 'Login' }).describe('Login header');
    this.elmError = page.getByRole('alert').describe('Login error message');
  }

  async open() {
    await this.navigateTo('/web/index.php/auth/login');
  }

  async enterUserName(userName: string) {
    await this.txtUserName.fill(userName);
    console.log(`Entered ${userName} on ${this.txtUserName.description()}`);
  }

  async enterPassword(password: string) {
    await this.txtPassword.fill(password);
    console.log(`Entered the password on ${this.txtPassword.description()}`);   // never print a password
  }

  async clickOnLogin() {
    await this.btnLogin.click();
    console.log(`Clicked on ${this.btnLogin.description()}`);
  }

  async performLogin(userName: string, password: string) {
    await this.enterUserName(userName);
    await this.enterPassword(password);
    await this.clickOnLogin();
  }

  async verifyLoginPageDisplayed() {
    await expect(this.hdrLogin).toBeVisible();
    console.log('Login page is displayed');
  }

  async verifyErrorMessage(message: string) {
    await expect(this.elmError).toContainText(message);
    console.log(`Login error shows: ${message}`);
  }
}
