type Book = {
    bookName: string;
    price: number;
    pages: number;
};

// Convert all property types into string
type StringBook<T> = {
    [K in keyof T]: string;
};

let book1: StringBook<Book> = {
    bookName: "JavaScript Basics",
    price: "500",
    pages: "250"
};

console.log(book1);
console.log("Book Name:", book1.bookName);
console.log("Price:", book1.price);
console.log("Pages:", book1.pages);