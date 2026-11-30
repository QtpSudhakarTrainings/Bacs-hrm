// utils/datagen.ts
// HRM is shared by the whole batch, so every test creates its own unique data.

// A random whole number between nStart and nEnd
export function getRandomNumber(nStart: number = 10000, nEnd: number = 100000): number {
  return Math.floor(Math.random() * (nEnd - nStart)) + nStart;
}

// HRM allows at most 10 characters in Employee Id, e.g. EMP48213
export function uniqueEmployeeId(): string {
  return `EMP${getRandomNumber()}`;
}

// A last name nobody else in the batch will have, e.g. user1764139200123
export function uniqueLastName(): string {
  return 'user' + Date.now();
}
