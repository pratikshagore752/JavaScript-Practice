// Array in the TypeScript

//let marks: number[] = [70, 80, 90, 65, 85];

//console.log(marks);
//console.log(marks[0]); 
//console.log(marks[2]); 

//marks.push(95);

//console.log(marks);

let names: string[] = ["Pratiksha", "Raavi", "Astha"];
names.push("Sneha");
console.log(names);

// Union Types

let studentID: number | string;
studentID =21;
console.log(studentID);

studentID ="mca21";
console.log(studentID);


let result5: string | number;
result5 = "Pass";
result5 = 85;
console.log(result5);

//Type Alias

type Student1={
    name: string;
    age: number;
    address: string;
};
let Student2:Student1 ={
    name:"Pratiksha",
    age:21,
    address:"Baramati"

};

let Student3:Student1 ={
    name:"Vardhan",
    age:24,
    address:"Baramati"

};
console.log(Student2);
console.log(Student3);

//Optional Properties

type Emp= {
    name: string;
    age: number;
    phone?: number;
};

let emp: Emp = {
    name: "Vardhan",
    age: 23,
};

let emp1: Emp = {
    name: "Pratiksha",
    age: 21,
    phone: 9876543210
};

console.log(emp);
console.log(emp1);


//function

function add1(a: number, b: number): number
{
    return a + b;
}
let answer = add1(15, 20);
console.log("Addition:", answer);


function greet1(name: string): string 
{
    return "Hello " + name;
}
console.log(greet1("Pratiksha"));


//class

class Mobile {
    brand: string;
    price: number;

    constructor(brand: string, price: number) {
        this.brand = brand;
        this.price = price;
    }

    display(): void {
        console.log("Brand:", this.brand);
        console.log("Price:", this.price);
    }
}

let mobile1 = new Mobile("Samsung", 25000);
let mobile2 = new Mobile("Apple", 70000);

mobile1.display();
mobile2.display();

//type Guards

function printID(id: string | number) {
if (typeof id === "string") {
console.log(id.toUpperCase()); 
}
}

//Type Narrowing

function printValue(value: string | number): void {
    if (typeof value === "string") {
        console.log("Text:", value.toUpperCase());
    } else {
        console.log("Number:", value * 2);
    }
}

printValue("hello");
printValue(10);


//Generies

function displayData<T>(data: T): T {
    return data;
}

console.log(displayData<number>(100));
console.log(displayData<string>("Hello"));
console.log(displayData<boolean>(true));


//var city1 : string;
//city1 = "pune";
//console.log(city1);



function checkResult(marks: number): string {
    if (marks >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
}

console.log("Amit:", checkResult(75));
console.log("Rahul:", checkResult(30));
console.log("Priya:", checkResult(90));

//bill process

function calculateBill(price: number, quantity: number): number {
    let total = price * quantity;
    return total;
}

let bill1 = calculateBill(100, 3);
let bill2 = calculateBill(250, 2);

console.log("Total for item 1:", bill1);
console.log("Total for item 2:", bill2);
console.log("Grand Total:", bill1 + bill2);