// Exercise 1 – Basic callback
// Problem: Create two functions.
// 1. greet() should print "Hello Ashwini".
// 2. processUser(callback) should accept a callback and execute it.
// 3. Pass greet into processUser().

function greet() {
    console.log("Hello Ashwini")
}

function processUser(callback) {
  callback()   
}

processUser(greet)
