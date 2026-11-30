// pages/personaldetails.page.ts
import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class PersonalDetailsPage extends BasePage {
  private hdrPersonalDetails: Locator;
  private txtFirstName: Locator;
  private txtLastName: Locator;
  private txtEmployeeId: Locator;

  constructor(page: Page) {
    super(page);
    this.hdrPersonalDetails = page.getByRole('heading', { name: 'Personal Details' }).describe('Personal Details header');
    this.txtFirstName = page.getByRole('textbox', { name: 'First Name' }).describe('First Name textbox');
    this.txtLastName = page.getByRole('textbox', { name: 'Last Name' }).describe('Last Name textbox');
    this.txtEmployeeId = page.locator("//label[text()='Employee Id']/../..//input").describe('Employee Id textbox');
  }

  async verifyPersonalDetailsDisplayed() {
    await expect(this.hdrPersonalDetails).toBeVisible();
    console.log('Personal Details page is displayed');
  }

  // Soft assertions: report every wrong field, not only the first one
  async verifyEmployeeDetails(firstName: string, lastName: string, employeeId: string) {
    await expect.soft(this.txtFirstName).toHaveValue(firstName);
    await expect.soft(this.txtLastName).toHaveValue(lastName);
    await expect.soft(this.txtEmployeeId).toHaveValue(employeeId);
    console.log(`Checked the details of ${firstName} ${lastName} (${employeeId})`);
  }
}
