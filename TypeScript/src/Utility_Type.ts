type Person1 = {
    name: string;
    age: number;
    city: string;
};

// Partial – All properties become optional
let person1: Partial<Person> = {
    name: "Pratiksha"
};

// Readonly – Values cannot be changed
let person2: Readonly<Person> = {
    name: "Pratiksha",
    age: 22,
   
};

// Pick – Select specific properties
let person3: Pick<Person, "name" | "age"> = {
    name: "Pratiksha",
    age: 22
};

// Omit – Exclude specific properties
let person4: Omit<Person, "city"> = {
    name: "Pratiksha",
    age: 22
};

console.log(person1);
console.log(person2);
console.log(person3);
console.log(person4);