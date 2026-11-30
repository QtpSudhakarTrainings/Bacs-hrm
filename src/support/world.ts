// src/support/world.ts
import { setWorldConstructor, World, type IWorldOptions } from '@cucumber/cucumber';
import type { BrowserContext, Page } from '@playwright/test';
import { LoginPage, DashboardPage, PIMPage, AddEmployeePage, PersonalDetailsPage } from '../../pages';

export class HrmWorld extends World {
  context!: BrowserContext;
  page!: Page;
  loginPage!: LoginPage;
  dashboardPage!: DashboardPage;
  pimPage!: PIMPage;
  addEmployeePage!: AddEmployeePage;
  personalDetailsPage!: PersonalDetailsPage;

  // what one scenario remembers between its steps
  firstName = '';
  lastName = '';
  employeeId = '';

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(HrmWorld);
