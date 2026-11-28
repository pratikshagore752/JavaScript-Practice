// Conditional Statements

let marks = 76;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >=  50) {
    console.log("Grade C");
} else {
    console.log("Needs improvement");
}

// Simple switch example
let day = "Monday";

switch (day) {
    case "Monday":
        console.log("Start of the week");
        break;
    case "Sunday":
        console.log("Weekend");
        break;
    default:
        console.log("Regular day");
}
