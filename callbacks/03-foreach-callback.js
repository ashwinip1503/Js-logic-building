const students = [
    { name: "Amit", marks: 80 },
    { name: "Neha", marks: 90 },
    { name: "Raj", marks: 75 }
];


function displayStudent(student) {
    console.log(student.name, "scored", student.marks);
}

function processStudents(callback){
  students.forEach((student,index)=>{
callback(student)
    
  })
}

processStudents(displayStudent)
