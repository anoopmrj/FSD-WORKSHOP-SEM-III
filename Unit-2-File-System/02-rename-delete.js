const fs = require("fs/promises");
const path = require("path");

async function main() {
    const oldFile = path.join(__dirname, "temp.txt");
    const newFile = path.join(__dirname, "renamed.txt");

    await fs.writeFile(oldFile, "Test file");
    console.log("File created");

    await fs.rename(oldFile, newFile);
    console.log("File renamed");

    await fs.unlink(newFile);
    console.log("File deleted");
}

main().catch(console.error);







