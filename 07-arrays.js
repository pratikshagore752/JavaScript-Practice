// Arrays and Common Array Methods

const numbers = [10, 20, 30, 40, 50];

console.log("First item:", numbers[0]);

// forEach: visit each item
numbers.forEach((number) => console.log("Number:", number));

// map: create a new array
const doubled = numbers.map((number) => number * 2);
console.log("Doubled:", doubled);

// filter: keep items matching a condition
const greaterThanTwenty = numbers.filter((number) => number > 20);
console.log("Greater than 20:", greaterThanTwenty);

// reduce: calculate one final value
const total = numbers.reduce((sum, number) => sum + number, 0);
console.log("Total:", total);
