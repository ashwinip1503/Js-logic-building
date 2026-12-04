// Exercise 2 – Callback with parameters
// Goal: Understand how to pass data from one function to another using a callback.
// Problem statement
// Create two functions:
// 1. calculate(a, b, callback) – accepts two numbers and a callback.
// 2. Calculate the sum of a and b.
// 3. Pass the result to the callback function.
// 4. displayResult(result) – prints the result.

function displayResult(result) {
    console.log("Addition:", result);
}

function calculate(a, b, callback) {
    let result = a + b;

    callback(result);
}

calculate(10, 5, displayResult);
