// if
function checkAge(age) {
    if (age >= 18) {
        console.log("Eligible to vote");
    }
}

checkAge(20);



// if else
function checkNumber(num) {
    if (num % 2 === 0) {
        console.log("Even number");
    } else {
        console.log("Odd number");
    }
}

checkNumber(7);



// if else if
function checkGrade(marks) {
    if (marks >= 90) {
        console.log("Grade A");
    } else if (marks >= 80) {
        console.log("Grade B");
    } else if (marks >= 70) {
        console.log("Grade C");
    } else {
        console.log("Fail");
    }
}

checkGrade(75);




// Switch
function checkDay(day) {
    switch (day) {
        case "Monday":
            console.log("Start of the week");
            break;

        case "Friday":
            console.log("Weekend is near");
            break;

        case "Sunday":
            console.log("Holiday");
            break;

        default:
            console.log("Normal day");
    }
}

checkDay("Monday");




// Ternary operator
function votingStatus(age) {
    let result = age >= 18 ? "Eligible" : "Not eligible";
    console.log(result);
}

votingStatus(20);





// Nested if
function checkPositiveEven(num) {
    if (num > 0) {
        if (num % 2 === 0) {
            console.log("Positive even number");
        } else {
            console.log("Positive odd number");
        }
    } else {
        console.log("Negative number or zero");
    }
}

checkPositiveEven(10);