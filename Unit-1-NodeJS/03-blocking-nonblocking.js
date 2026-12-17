// Unit 1 - Practical 3
// Blocking vs Non-Blocking

const fs = require("fs");

console.log("Program Started");

// Blocking operation
const data = fs.readFileSync(__filename, "utf8");

console.log("Blocking: File reading completed");

console.log("After Blocking Operation");

// Non-Blocking operation
fs.readFile(__filename, "utf8", (err, data) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("Non-Blocking: File reading completed");
});

console.log("After Non-Blocking Operation");

console.log("Program Ended");





