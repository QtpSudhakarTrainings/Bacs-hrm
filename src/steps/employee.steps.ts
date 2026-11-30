// src/steps/employee.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { uniqueLastName } from '../../utils/datagen';
import type { HrmWorld } from '../support/world';

When('I add an employee named {string}', async function (this: HrmWorld, firstName: string) {
  this.firstName = firstName;
  this.lastName = uniqueLastName();
  await this.addEmployeePage.open();
  this.employeeId = await this.addEmployeePage.addEmployee(this.firstName, this.lastName);
});

Given('I have added an employee named {string}', async function (this: HrmWorld, firstName: string) {
  this.firstName = firstName;
  this.lastName = uniqueLastName();
  await this.addEmployeePage.open();
  this.employeeId = await this.addEmployeePage.addEmployee(this.firstName, this.lastName);
  await this.personalDetailsPage.verifyPersonalDetailsDisplayed();
});

When('I save an empty Add Employee form', async function (this: HrmWorld) {
  await this.addEmployeePage.open();
  await this.addEmployeePage.clickOnSave();
});

When('I search the Employee List for that Employee Id', async function (this: HrmWorld) {
  await this.pimPage.clickOnEmployeeListLink();
  await this.pimPage.searchByEmployeeId(this.employeeId);
});

Then('I see the message {string}', async function (this: HrmWorld, message: string) {
  await expect(this.page.getByText(message).first()).toBeVisible();
});

Then('I see {int} {string} messages', async function (this: HrmWorld, count: number, message: string) {
  await expect(this.page.getByText(message, { exact: true })).toHaveCount(count);
});

Then('the Personal Details page shows the new employee', async function (this: HrmWorld) {
  await this.personalDetailsPage.verifyPersonalDetailsDisplayed();
  await this.personalDetailsPage.verifyEmployeeDetails(this.firstName, this.lastName, this.employeeId);
});

Then('the result shows {string}', async function (this: HrmWorld, text: string) {
  await this.pimPage.verifyRecordsFound(text);
  await expect(this.pimPage.employeeRow(this.lastName)).toContainText(this.firstName);
});
