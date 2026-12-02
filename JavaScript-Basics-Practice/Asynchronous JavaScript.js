// setTimeout

console.log("Program Started");

setTimeout(function() {
    console.log("Hello Pratiksha!");
}, 2000);

console.log("Program Ended");

//setInterval

let count = 1;

let timer = setInterval(function() {
    console.log(count);

    count++;

    if (count > 5) {
        clearInterval(timer);
    }
}, 1000);

//Callback Function

function studentDetails(name, callback) {
    console.log("Student Name:", name);
    callback();
}

function message() {
    console.log("Welcome to JavaScript Practice!");
}

studentDetails("Pratiksha", message);