function stringPractice() {
    let text = " Hello JavaScript ";

    console.log(text.trim());

    console.log(text.toUpperCase());


    console.log(text.toLowerCase());


    console.log(text.trim().split(" "));

    
    console.log(text.replace("JavaScript", "World"));


    console.log(text.substring(1, 6));

    
    console.log(text.length);

    
    let fruits = ["Apple", "Banana", "Mango"];

    console.log(fruits.join(", "));
}

stringPractice();