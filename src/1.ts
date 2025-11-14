class Student {
  constructor(
    public name: string,
    public age: number,
    public grade: string
  ) {}
}

const student = new Student("Max", 25, "B");
console.log(student.name);
console.log(student.age); 
console.log(student.grade); 

export {}; 