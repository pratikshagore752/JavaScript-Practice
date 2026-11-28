// Operators
let a = 10;
let b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);

console.log(a > b);
console.log(a === b);
console.log(a !== b);

console.log(a > 5 && b < 10);
console.log(a > 5 || b > 10);
console.log(!(a > b));

// Assignment operators
let x = 10;

x += 5;
console.log(x);

x -= 2;
console.log(x);

x *= 2;
console.log(x);


function add(a, b) {
    return a + b;
}

console.log(add(5, 3));