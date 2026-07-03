/* ==========================================================
   EMPLOYEE ARRAY TASKS 1-10 + CHALLENGE TASK
   ========================================================== */

/* ---------- Task 1 - Find the Highest Salary ---------- */
let employees = [
  { name: "Naveen", id: 101, salary: 30000 },
  { name: "John",   id: 102, salary: 60000 },
  { name: "Arun",   id: 103, salary: 45000 },
];

function findHighestSalary(list) {
  let highest = list[0];
  list.forEach(emp => {
    if (emp.salary > highest.salary) highest = emp;
  });
  return highest;
}

const topEarner = findHighestSalary(employees);
console.log("Highest Salary : " + topEarner.salary);
console.log("Employee Name : " + topEarner.name);
console.log("");


/* ---------- Task 2 - Find Employee by ID ---------- */
function findEmployeeById(list, searchId) {
  const emp = list.find(e => e.id === searchId);
  if (emp) {
    console.log("Employee Found");
    console.log("Name : " + emp.name);
    console.log("Salary : " + emp.salary);
  } else {
    console.log("Employee Not Found");
  }
}

let searchId = 103;
findEmployeeById(employees, searchId);
console.log("");


/* ---------- Task 3 - Calculate Salary with Bonus ---------- */
let bonus = 5000;

function showSalaryWithBonus(list, bonusAmount) {
  list.forEach(emp => {
    console.log(`${emp.name} : ${emp.salary + bonusAmount}`);
  });
}

showSalaryWithBonus(employees, bonus);
console.log("");


/* ---------- Task 4 - Experience Check ---------- */
let employeesExp = [
  { name: "Naveen", experience: 2 },
  { name: "John",   experience: 7 },
  { name: "Arun",   experience: 5 },
];

function checkExperience(list) {
  list.forEach(emp => {
    const level = emp.experience >= 5 ? "Senior Employee" : "Junior Employee";
    console.log(`${emp.name} - ${level}`);
  });
}

checkExperience(employeesExp);
console.log("");


/* ---------- Task 5 - Display Only Employee Names ---------- */
function showNames(list) {
  list.forEach(emp => console.log(emp.name));
}

showNames(employees);
console.log("");


/* ---------- Task 6 - Display Employee IDs ---------- */
function showIds(list) {
  list.forEach(emp => console.log(emp.id));
}

showIds(employees);
console.log("");


/* ---------- Task 7 - Find Total Salary ---------- */
function totalSalary(list) {
  return list.reduce((sum, emp) => sum + emp.salary, 0);
}

console.log("Total Salary : " + totalSalary(employees));
console.log("");


/* ---------- Task 8 - Employees Earning More Than ₹40,000 ---------- */
function highEarners(list, limit) {
  return list.filter(emp => emp.salary > limit);
}

highEarners(employees, 40000).forEach(emp => console.log(emp.name));
console.log("");


/* ---------- Task 9 - Increase Salary ---------- */
function increaseSalary(list, amount) {
  list.forEach(emp => {
    emp.salary += amount;
    console.log(`${emp.name} : ${emp.salary}`);
  });
}

// NOTE: Using a fresh copy so earlier tasks' salary values aren't affected
let employeesForRaise = employees.map(emp => ({ ...emp }));
increaseSalary(employeesForRaise, 5000);
console.log("");


/* ---------- Task 10 - Employee Report (Template Literals) ---------- */
function employeeReport(list) {
  list.forEach(emp => {
    console.log(`Employee Name : ${emp.name}
Employee ID : ${emp.id}
Salary : ${emp.salary}
`);
  });
}

employeeReport(employees);


/*CHALLENGE TASK */
  
console.log("========== CHALLENGE TASK ==========");

let challengeEmployees = [
  { name: "Naveen", id: 101, salary: 30000 },
  { name: "John",   id: 102, salary: 60000 },
  { name: "Arun",   id: 103, salary: 45000 },
];

// 1. Total number of employees
console.log("Total Employees : " + challengeEmployees.length);

// 2. Highest salary
const highest = findHighestSalary(challengeEmployees);
console.log("Highest Salary : " + highest.salary);

// 3. Lowest salary
function findLowestSalary(list) {
  let lowest = list[0];
  list.forEach(emp => {
    if (emp.salary < lowest.salary) lowest = emp;
  });
  return lowest;
}
const lowest = findLowestSalary(challengeEmployees);
console.log("Lowest Salary : " + lowest.salary);

// 4. Total salary of all employees
console.log("Total Salary : " + totalSalary(challengeEmployees));

// 5. Employee earning the highest salary
console.log("Highest Paid Employee : " + highest.name);

// 6. Employee earning the lowest salary
console.log("Lowest Paid Employee : " + lowest.name);

// 7. Employees whose salary is greater than ₹40,000
console.log("Employees earning more than ₹40,000:");
highEarners(challengeEmployees, 40000).forEach(emp => console.log(emp.name));

// 8. Search an employee by ID
console.log("Search Employee ID 102:");
findEmployeeById(challengeEmployees, 102);

// 9. Add ₹5,000 bonus to every employee and display the new salary
console.log("Salary after ₹5000 bonus:");
let challengeWithBonus = challengeEmployees.map(emp => ({
  ...emp,
  salary: emp.salary + 5000,
}));
challengeWithBonus.forEach(emp => console.log(`${emp.name} : ${emp.salary}`));

// 10. Professional employee report using template literals
console.log("Employee Report:");
employeeReport(challengeEmployees);