// pages/pim.page.ts — the PIM module: Employee List with its search form
import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class PIMPage extends BasePage {
  private hdrEmployeeInformation: Locator;
  private lnkAddEmployee: Locator;
  private lnkEmployeeList: Locator;
  private txtEmployeeId: Locator;
  private btnSearch: Locator;
  private elmRecordsFound: Locator;
  private btnYesDelete: Locator;

  constructor(page: Page) {
    super(page);
    this.hdrEmployeeInformation = page.getByRole('heading', { name: 'Employee Information' }).describe('Employee Information header');
    this.lnkAddEmployee = page.getByRole('link', { name: 'Add Employee' }).describe('Add Employee link');
    this.lnkEmployeeList = page.getByRole('link', { name: 'Employee List' }).describe('Employee List link');
    this.txtEmployeeId = page.locator("//label[text()='Employee Id']/../..//input").describe('Employee Id textbox');
    this.btnSearch = page.getByRole('button', { name: 'Search' }).describe('Search button');
    this.elmRecordsFound = page.getByText(/Records? Found/).first().describe('Records found text');
    this.btnYesDelete = page.getByRole('button', { name: 'Yes, Delete' }).describe('Yes, Delete button');
  }

  // One employee's row in the result table
  employeeRow(text: string): Locator {
    return this.page.getByRole('row').filter({ hasText: text });
  }

  async verifyPIMDisplayed() {
    await expect(this.hdrEmployeeInformation).toBeVisible();
    console.log('PIM Employee List is displayed');
  }

  async clickOnAddEmployeeLink() {
    await this.lnkAddEmployee.click();
    console.log(`Clicked on ${this.lnkAddEmployee.description()}`);
  }

  async clickOnEmployeeListLink() {
    await this.lnkEmployeeList.click();
    console.log(`Clicked on ${this.lnkEmployeeList.description()}`);
  }

  async searchByEmployeeId(employeeId: string) {
    await this.txtEmployeeId.fill(employeeId);
    await this.btnSearch.click();
    console.log(`Searched for Employee Id ${employeeId}`);
  }

  async verifyRecordsFound(text: string) {
    await expect(this.elmRecordsFound).toHaveText(text);
    console.log(`Result shows: ${text}`);
  }

  async deleteEmployee(text: string) {
    await this.employeeRow(text).locator('.bi-trash').click();
    await this.btnYesDelete.click();
    console.log(`Deleted the employee in the row with ${text}`);
  }

  async openEmployee(text: string) {
    await this.employeeRow(text).click();
    console.log(`Opened the employee in the row with ${text}`);
  }
}
