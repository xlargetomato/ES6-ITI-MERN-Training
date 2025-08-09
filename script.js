(function(num1, num2) {
  let sum = num1 + num2;
  console.log("The sum is: " + sum);
})(4, 6); 



const fruits = ['apple', 'banana', 'cherry'];

console.log("for in loop (gives indexes):");
for (let index in fruits) {
  console.log(index);
}

console.log("for of loop (gives values):");
for (let fruit of fruits) {
  console.log(fruit);
}

console.log("forEach method (gives values with index):");
fruits.forEach((fruit, index) => {
  console.log(index + ": " + fruit);
});

const numbers = [1, 2, 3];
const newNumbers = [...numbers, 4, 5]; 
console.log(newNumbers); 


class Student {
  constructor(name, university, faculty, finalGrade) {
    this.name = name;
    this.university = university;
    this.faculty = faculty;
    this.finalGrade = finalGrade;
  }

  printData() {
    console.log(`${this.name} is a student in faculty of ${this.faculty} in university ${this.university}`);
  }
}

const student1 = new Student("Ahmed", "Matrouh", "Specific Education", 99);
student1.printData();
