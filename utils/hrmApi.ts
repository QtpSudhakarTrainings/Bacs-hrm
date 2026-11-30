// utils/hrmApi.ts — small helpers around the HRM REST API (Day 4)
import { expect, type APIRequestContext } from '@playwright/test';

const EMPLOYEES = '/web/index.php/api/v2/pim/employees';

export interface NewEmployee {
  firstName: string;
  lastName: string;
  employeeId: string;
}

// POST /api/v2/pim/employees → returns the new employee's empNumber
export async function createEmployee(request: APIRequestContext, employee: NewEmployee): Promise<number> {
  const response = await request.post(EMPLOYEES, {
    data: { ...employee, middleName: '', empPicture: null },
  });
  await expect(response).toBeOK();
  const body = await response.json();
  return body.data.empNumber;
}

// DELETE /api/v2/pim/employees with { ids: [...] }
export async function deleteEmployee(request: APIRequestContext, empNumber: number): Promise<void> {
  const response = await request.delete(EMPLOYEES, { data: { ids: [empNumber] } });
  await expect(response).toBeOK();
}
