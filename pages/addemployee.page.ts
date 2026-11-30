// pages/addemployee.page.ts
import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';
import { uniqueEmployeeId } from '../utils/datagen';

export class AddEmployeePage extends BasePage {
  private hdrAddEmployee: Locator;
  private txtFirstName: Locator;
  private txtLastName: Locator;
  private txtEmployeeId: Locator;
  private fileProfilePicture: Locator;
  private btnSave: Locator;
  private elmRequired: Locator;

  constructor(page: Page) {
    super(page);
    this.hdrAddEmployee = page.getByRole('heading', { name: 'Add Employee' }).describe('Add Employee header');
    this.txtFirstName = page.getByRole('textbox', { name: 'First Name' }).describe('First Name textbox');
    this.txtLastName = page.getByRole('textbox', { name: 'Last Name' }).describe('Last Name textbox');
    this.txtEmployeeId = page.locator("//label[text()='Employee Id']/../..//input").describe('Employee Id textbox');
    this.fileProfilePicture = page.locator('input[type="file"]').describe('Profile picture file input');
    this.btnSave = page.getByRole('button', { name: 'Save' }).describe('Save button');
    this.elmRequired = page.getByText('Required', { exact: true }).describe('Required messages');
  }

  async open() {
    await this.navigateTo('/web/index.php/pim/addEmployee');
  }

  async verifyAddEmployeeDisplayed() {
    await expect(this.hdrAddEmployee).toBeVisible();
    console.log('Add Employee page is displayed');
  }

  async enterFirstName(firstName: string) {
    await this.txtFirstName.fill(firstName);
    console.log(`Entered First Name: ${firstName}`);
  }

  async enterLastName(lastName: string) {
    await this.txtLastName.fill(lastName);
    console.log(`Entered Last Name: ${lastName}`);
  }

  // Fills a unique Employee Id (or the one you pass) and returns it
  async enterEmployeeId(employeeId: string = uniqueEmployeeId()): Promise<string> {
    await this.txtEmployeeId.fill(employeeId);
    console.log(`Entered Employee Id: ${employeeId}`);
    return employeeId;
  }

  async uploadProfilePicture(filePath: string) {
    await this.fileProfilePicture.setInputFiles(filePath);
    console.log(`Uploaded profile picture: ${filePath}`);
  }

  async clickOnSave() {
    await this.btnSave.click();
    console.log(`Clicked on ${this.btnSave.description()}`);
  }

  // The whole "add an employee" flow in one call
  async addEmployee(firstName: string, lastName: string): Promise<string> {
    await this.enterFirstName(firstName);
    await this.enterLastName(lastName);
    const employeeId = await this.enterEmployeeId();
    await this.clickOnSave();
    return employeeId;
  }

  async verifyRequiredMessages(count: number) {
    await expect(this.elmRequired).toHaveCount(count);
    console.log(`${count} Required messages are displayed`);
  }
}
