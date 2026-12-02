function Student(name, course) {
    this.name = name;
    this.course = course;
}

Student.prototype.display = function() {
    console.log("Name:", this.name);
    console.log("Course:", this.course);
};

let student1 = new Student("Pratiksha", "MCA");

student1.display();