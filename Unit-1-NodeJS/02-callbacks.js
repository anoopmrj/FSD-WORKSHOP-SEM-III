// Unit 1 - Practical 2
// Understanding Callbacks in Node.js

function greet(name, callback) {
    console.log("Hello " + name);

    callback();
}

function message() {
    console.log("Welcome to Node.js Programming!");
}

// Calling function
greet("Anoop", message);





