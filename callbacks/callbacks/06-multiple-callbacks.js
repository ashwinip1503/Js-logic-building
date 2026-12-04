// Exercise 6 – Callback with conditional logic

// Your task:
// 1. Create processUsers(callback).
// 2. Use forEach() to iterate over users.
// 3. Pass each user to the callback.
// 4. Create checkAge(user).
// 5. If age is 18 or above, print the name with "Eligible".
// 6. Otherwise, print the name with "Not Eligible".
const users = [
    { id: 1, name: "Ashwini", age: 23 },
    { id: 2, name: "Rahul", age: 17 },
    { id: 3, name: "Priya", age: 25 },
    { id: 4, name: "Sneha", age: 16 }
];


function processUsers(callback) {
    users.forEach((user) => {
        callback(user);
    });
}

function checkAge(user) {
    if (user.age >= 18) {
        console.log(user.name, "-", "Eligible");
    } else {
        console.log(user.name, "-", "Not Eligible");
    }
}

processUsers(checkAge);
