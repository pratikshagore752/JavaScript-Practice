console.log("Start");

setTimeout(function() {
    console.log("SetTimeout");
}, 0);

console.log("Middle");

Promise.resolve().then(function() {
    console.log("Promise");
});

console.log("End");