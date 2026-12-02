let myPromise = new Promise(function(resolve, reject) {

    let marks = 75;

    if (marks >= 40) {
        resolve("Student Passed");
    } else {
        reject("Student Failed");
    }

});

myPromise
    .then(function(result) {
        console.log(result);
    })
    .catch(function(error) {
        console.log(error);
    });


    //Async and Await


    function getStudentData() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Student data received!");
        }, 2000);
    });
}

async function displayData() {
    console.log("Loading...");

    let result = await getStudentData();

    console.log(result);
}

displayData();