

//  Variables and Data Types
let studentName: string = "Pratiksha";
let studentAge: number = 22;
let isStudent: boolean = true;

console.log(studentName);
console.log(studentAge);
console.log(isStudent);

//  Type Inference
let marks = 80; 
console.log("Marks:", marks);

//  Any Type
let data: any = "Hello";
data = 100;
console.log("Any:", data);

//  Object
let student: { name: string; age: number } = {
    name: "Pratiksha",
    age: 22
};

console.log(student);

//  Function
function add(a: number, b: number): number {
   return a + b;
}

//console.log("Addition:", add(10, 20));

//  Optional and Default Parameter
function greet(name: string = "Guest"): string {
    return "Hello " + name;
}

console.log(greet());
console.log(greet("Pratiksha"));

//  Type Alias
type User = {
    name: string;
    age: number;
};

let user: User = {
    name: "Rahul",
    age: 25
};

console.log(user);

//  Interface
interface Person {
    name: string;
    age: number;
}

let person: Person = {
    name: "John",
    age: 30
};

console.log(person);

// Union Type
let value: string | number;

value = "Hello";
console.log(value);

value = 100;
console.log(value);

//  Intersection Type
type Employee = {
    name: string;
    role: string;
};

type Manager = {
    department: string;
};

type TeamLead = Employee & Manager;

let teamLead: TeamLead = {
    name: "Amit",
    role: "Team Lead",
    department: "IT"
};

console.log(teamLead);

// Tuple
let personData: [string, number] = ["John", 25];

console.log(personData);

//  Enum
enum Role {
    Admin,
    User,
    Guest
}

let userRole: Role = Role.User;

console.log("Role:", userRole);

//  Array
let numbers: number[] = [10, 20, 30, 40];

console.log(numbers);

//  Optional Property
type Student = {
    name: string;
    age?: number;
};

let student1: Student = {
    name: "Alice"
};

console.log(student1);

//  Readonly Property
type Product = {
    readonly id: number;
    name: string;
};

let product: Product = {
    id: 1,
    name: "Laptop"
};

console.log(product);

//  Type Assertion
//let inputElement = document.querySelector("#username")
   // as HTMLInputElement;

// Type Guard
function printId(id: string | number): void {
    if (typeof id === "string") {
        console.log(id.toUpperCase());
    } else {
        console.log(id);
    }
}

printId("hello");
printId(123);

