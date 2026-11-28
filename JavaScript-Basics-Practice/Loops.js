// For loop
function printNumbers() {
    for (let i = 1; i <= 5; i++) {
        console.log(i);
    }
}

printNumbers();

// While loop
function printWhile() {
    let i = 1;

    while (i <= 5) {
        console.log(i);
        i++;
    }
}

printWhile();

// Do while loop
function printDoWhile() {
    let i = 1;

    do {
        console.log(i);
        i++;
    } while (i <= 5);
}

printDoWhile();

// For in loop
function showPerson() {
    let person = {
        name: "Pratiksha",
        age: 22,
        city: "Baramati"
    };

    for (let key in person) {
        console.log(key, person[key]);
    }
}

showPerson();

// For of loop
function showFruits() {
    let fruits = ["Apple", "Banana", "Mango"];

    for (let fruit of fruits) {
        console.log(fruit);
    }
}

showFruits();

// Break
function stopLoop() {
    for (let i = 1; i <= 5; i++) {
        if (i === 3) {
            break;
        }

        console.log(i);
    }
}

stopLoop();

// Continue
function skipNumber() {
    for (let i = 1; i <= 5; i++) {
        if (i === 3) {
            continue;
        }

        console.log(i);
    }
}

skipNumber();