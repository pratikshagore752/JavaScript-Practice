//  Function Declaration
function addition(a, b) {
    return a + b;
}

console.log(addition(10, 20));


// Function Expression
const subtraction = function(a, b) {
    return a - b;
};

console.log(subtraction(20, 5));


//  Arrow Function
const multiplication = (a, b) => {
    return a * b;
};

console.log(multiplication(5, 4));


// Default parameter
function greet(name = "Guest") {
    console.log("Hello", name);
}

greet();
greet("Pratiksha");


// Rest parameter
function total(...numbers) {
    let sum = 0;

    for (let num of numbers) {
        sum = sum + num;
    }

    return sum;
}

console.log(total(10, 20, 30, 40));


// Function scope
function showMessage() {
    let message = "Hello";

    console.log(message);
}

showMessage();


// Closure
function counter() {
    let count = 0;

    return function() {
        count++;
        console.log(count);
    };
}

const increment = counter();

increment();
increment();
increment();


// Callback function
function processName(name, callback) {
    console.log("Name:", name);
    callback();
}

function displayMessage() {
    console.log("Welcome!");
}

processName("Pratiksha", displayMessage);


// Higher-order function
//function multiplyBy(number) {
//   return function(value) {
//        return value * number; //   };
//}

//const double = multiplyBy(2);

//console.log(double(5));
//console.log(double(10));


// IIFE
(function() {
    console.log("Function executed immediately");
})();