// Unit 1 - Practical 4
// Understanding Event Loop

console.log("Start");

setTimeout(() => {
    console.log("Inside SetTimeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Inside Promise");
});

console.log("End");













