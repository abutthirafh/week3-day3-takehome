
// Define the Student type
type Student = {
    name: string;
    className: string;
    score: number;
};

// 1. Make a list of five students and print how many there are.
let studentList: Student[] = [
    { name: "Alice", className: "Math", score: 85 },
    { name: "Bob", className: "Science", score: 92 },
    { name: "Charlie", className: "History", score: 78 },
    { name: "Diana", className: "English", score: 95 },
    { name: "Ethan", className: "Art", score: 88 }
];

console.log("Initial number of students:", studentList.length);


// 2. Write addStudent(list, student) that adds a student to the list.
function addStudent(list: Student[], student: Student): void {
    list.push(student);
}

// Use it to add a sixth student
let newStudent: Student = { name: "Fiona", className: "Physics", score: 90 };
addStudent(studentList, newStudent);
console.log("Added a student. New total:", studentList.length);


// 3. Write findByName(list, name) that returns the matching student, or undefined.
function findByName(list: Student[], name: string): Student | undefined {
    // The find() method returns the first element that satisfies the condition
    // If no element is found, it returns undefined automatically
    return list.find(student => student.name === name);
}

// Test the function (optional)
console.log("Finding Bob:", findByName(studentList, "Bob"));


// 4. Write classAverage(list) that returns the average score.
function classAverage(list: Student[]): number {
    if (list.length === 0) return 0; // Prevent division by zero
    
    // Calculate the sum of all scores
    let totalScore = list.reduce((sum, student) => sum + student.score, 0);
    
    // Return the average
    return totalScore / list.length;
}

console.log("Class Average:", classAverage(studentList));


// 5. Turn the list into JSON text and print it. 
let jsonString: string = JSON.stringify(studentList);
console.log("JSON String:", jsonString);

// Turn it back and print the first student's name.
let parsedList: Student[] = JSON.parse(jsonString);
console.log(
    "First student's name from parsed JSON:",
    parsedList[0]?.name
);


// ---------------------------------------------------------
// Finished early? Write topStudent(list).
// This function finds the student with the highest score.
function topStudent(list: Student[]): Student | null {
    if (list.length === 0) return null;
    
    // We can use reduce to find the object with the max score
    return list.reduce((highest, current) => {
        return (current.score > highest.score) ? current : highest;
    });
}

console.log("Top Student:", topStudent(studentList));
