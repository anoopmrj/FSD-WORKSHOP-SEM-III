const fs = require("fs/promises");
const path = require("path");

async function main() {
    const file = path.join(__dirname, "notes.txt");

    await fs.writeFile(file, "Hello Node.js\n");
    await fs.appendFile(file, "Learning File System\n");

    const data = await fs.readFile(file, "utf8");
    console.log(data);
}

main().catch(console.error);











