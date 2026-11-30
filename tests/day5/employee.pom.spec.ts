// tests/day5/employee.pom.spec.ts
import { test, expect } from '../../fixtures/basetest';
import employees from '../../test-data/employees.json';
import { uniqueLastName } from '../../utils/datagen';

// Data driven: one test per row of employees.json
for (const employee of employees) {
  test(`add employee: ${employee.firstName}`, async ({ App }) => {
    const lastName = uniqueLastName();

    await App.addEmployeePage.open();
    await App.addEmployeePage.verifyAddEmployeeDisplayed();
    const employeeId = await App.addEmployeePage.addEmployee(employee.firstName, lastName);

    await App.addEmployeePage.verifyToastMessage('Successfully Saved');
    await App.personalDetailsPage.verifyPersonalDetailsDisplayed();
    await App.personalDetailsPage.verifyEmployeeDetails(employee.firstName, lastName, employeeId);
  });
}

test('search and delete an employee', async ({ App }) => {
  const lastName = uniqueLastName();

  await test.step('Add the employee', async () => {
    await App.addEmployeePage.open();
    const employeeId = await App.addEmployeePage.addEmployee('bacs', lastName);
    await App.personalDetailsPage.verifyPersonalDetailsDisplayed();

    await App.pimPage.clickOnEmployeeListLink();
    await App.pimPage.searchByEmployeeId(employeeId);
    await App.pimPage.verifyRecordsFound('(1) Record Found');
  });

  await test.step('Delete it', async () => {
    await App.pimPage.deleteEmployee(lastName);
    await App.pimPage.verifyToastMessage('Successfully Deleted');
    await expect(App.pimPage.employeeRow(lastName)).toHaveCount(0);
  });
});
