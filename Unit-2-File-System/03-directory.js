const fs = require("fs/promises");
const path = require("path");

async function main() {
    const dir = path.join(__dirname, "demo-folder");

    await fs.mkdir(dir, { recursive: true });
    console.log("Folder created");

    await fs.writeFile(path.join(dir, "a.txt"), "Hello");
    console.log("Files:", await fs.readdir(dir));

    await fs.rm(dir, { recursive: true });
    console.log("Folder deleted");
}

main().catch(console.error);










