// hrm-helpers.js — Day 1 milestone: plain JavaScript, no Playwright yet

const employees = [
  { id: '0101', firstName: 'Asha',  lastName: 'Rao',    jobTitle: 'QA Engineer',     status: 'Full-Time Permanent', city: 'Hyderabad' },
  { id: '0102', firstName: 'Ravi',  lastName: 'Kumar',  jobTitle: 'Developer',       status: 'Full-Time Permanent', city: 'Bengaluru' },
  { id: '0103', firstName: 'Meena', lastName: 'Iyer',   jobTitle: 'QA Engineer',     status: 'Part-Time Internship', city: 'Chennai' },
  { id: '0104', firstName: 'John',  lastName: 'Thomas', jobTitle: 'Support Analyst', status: 'Freelance',           city: 'Bengaluru' },
  { id: '0105', firstName: 'Priya', lastName: 'Sharma', jobTitle: 'QA Lead',         status: 'Full-Time Permanent', city: 'Pune' },
];

// 1. A function with a template literal: the name as HRM shows it in a search
function fullName(employee) {
  return `${employee.firstName} ${employee.lastName}`;
}

// 2. An arrow function with a regular expression: HRM allows at most 10 letters or digits
const isValidEmployeeId = (id) => /^[A-Za-z0-9]{1,10}$/.test(id);

// 3. A function with a default parameter: a unique Employee Id for every test run
function uniqueEmployeeId(prefix = 'EMP') {
  return prefix + Math.floor(10000 + Math.random() * 90000);   // e.g. EMP48213
}

// 4. Array methods: filter, map, reduce
const qaNames = employees.filter((e) => e.jobTitle.startsWith('QA')).map(fullName);
const permanentCount = employees.filter((e) => e.status === 'Full-Time Permanent').length;
const perCity = employees.reduce((acc, { city }) => {
  acc[city] = (acc[city] ?? 0) + 1;
  return acc;
}, {});

// 5. async/await with try/catch: pretend to search the Employee List on the server
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function findEmployee(id) {
  await wait(200);
  const found = employees.find((e) => e.id === id);
  if (!found) throw new Error(`No Records Found for Employee Id ${id}`);
  return found;
}

async function main() {
  console.log('Valid Employee Ids?', isValidEmployeeId('0101'), isValidEmployeeId('EMP-2026-0001'));
  console.log('New Employee Id looks valid?', isValidEmployeeId(uniqueEmployeeId()));
  console.log('QA team:', qaNames);
  console.log('Full-Time Permanent:', permanentCount);
  console.log('Employees per city:', perCity);

  const employee = await findEmployee('0103');
  console.log(`Found ${fullName(employee)}, ${employee.jobTitle}`);

  try {
    await findEmployee('9999');
  } catch (error) {
    console.log('Handled:', error.message);
  }
}

main();
