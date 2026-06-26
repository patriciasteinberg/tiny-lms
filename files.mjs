import fs from "node:fs/promises";

try {
    await fs.mkdir("./products");
} catch {
    console.log("Directory already exists");
}

await fs.writeFile(
    "./products/laptop.txt",
    JSON.stringify({ color: "Blue", size: "L" }),
);

const data = await fs.readFile("./products/laptop.txt", "utf-8");
const dir = await fs.readdir("./products", {
    recursive: true,
});
