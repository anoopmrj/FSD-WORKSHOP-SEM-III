// Unit 1 - Practical 5
// Understanding Async and Await

function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received successfully!");
        }, 2000);
    });
}

async function showData() {
    console.log("Fetching data...");

    const result = await getData();

    console.log(result);

    console.log("Program completed");
}

showData();










