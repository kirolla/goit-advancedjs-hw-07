class Employee {
  constructor(
    public name: string,  
    private department: string, 
    protected salary: number
  ) {}

  getEmployeeDetails() {
    return `Name: ${this.name}, Department: ${this.department}, Salary: ${this.salary}`;
  }
}

class Manager extends Employee {
  constructor(name: string, department: string, salary: number) {
    super(name, department, salary + 10000);
  }
}

// Приклад використання
const emp = new Employee("Lisa", "Buhg", 50000);
console.log(emp.getEmployeeDetails()); 

const mgr = new Manager("Max", "IT", 50000);
console.log(mgr.getEmployeeDetails()); 

export {};