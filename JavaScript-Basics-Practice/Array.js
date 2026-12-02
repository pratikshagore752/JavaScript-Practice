let fruits = ["Apple", "Banana", "Mango"];
fruits.push("Cheery")
console.log(fruits); 

//objects

let person = {
    name: "Raavi",
    age: 22,
    city: "Pune"
};

console.log(person.name);
console.log(person.age);
console.log(person.city);

//Array Methods .map()


let numbers = [1, 2, 3, 4];

let result = numbers.map(num => num * 2);

console.log(result);

//filter()

let numbers1 = [10, 20, 30, 40, 50];
let result1 = numbers1.filter(num => num > 25);
console.log(result1);


//.reduce()
let numbers3 = [10, 20, 30, 40];

let total = numbers3.reduce((sum, num) => sum + num, 0);

console.log(total);

//forEach

let fruits1 = ["Apple", "Banana", "Mango"];

fruits1.forEach(fruit => {
    console.log(fruit);
});

//pop
let fruit = ["Apple", "Banana", "Mango"];
fruits.pop();
console.log(fruits);

//unshift
fruits.unshift("Apple");
console.log(fruits);


//slice()
let num = [10, 20, 30, 40, 50];
let int = num.slice(1, 4);
console.log(int);
console.log(num);

//concat

let arr1 = [10, 20, 30];
let arr2 = [40, 50];

let r = arr1.concat(arr2);

console.log(r);


//join()
let fruit3 = ["Apple", "Banana", "Mango"];

let result4 = fruits3.join(" - ");

console.log(result4);


//reverse()
let num1 = [1, 2, 3, 4, 5];

numbers.reverse();
console.log(num1);