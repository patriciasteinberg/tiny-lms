import { createServer } from "node:http";
import { Router } from "./router.mjs";
import { customRequest } from "./custom-request.mjs";
import { customResponse } from "./custom-response.mjs";
import { readdir, mkdir, writeFile, readFile } from "node:fs/promises";

const HOST = "http://localhost:3000";
const router = new Router();

router.get("/", (req, res) => {
    res.status(200).end("Home");
});

router.get("/products", async (req, res) => {
    const category = req.query.get("category");
    const slug = req.query.get("slug");

    try {
        if (!category || !slug) {
            const products = await readdir(`./products`, {
                recursive: true,
            });
            const jsonFiles = products.filter((file) => file.endsWith(".json"));
            const files = await Promise.all(
                jsonFiles.map((path) =>
                    readFile(`./products/${path}`, "utf-8"),
                ),
            );
            const filesJson = files.map(JSON.parse);

            res.status(200).end(JSON.stringify(filesJson));
            return;
        }

        const product = await readFile(
            `./products/${category}/${slug}.json`,
            "utf-8",
        );
        res.status(200).end(product);
    } catch (error) {
        res.status(404).end("Product not found");
        return;
    }
});

router.post("/products", async (req, res) => {
    try {
        const { category, slug } = JSON.parse(req.body);

        if (!category || !slug) {
            res.status(400).end("Missing category or slug");
            return;
        }

        await mkdir(`./products/${category}`, { recursive: true });
        await writeFile(`./products/${category}/${slug}.json`, req.body);
        res.status(201).json({ category, slug });
    } catch (error) {
        res.status(500).end("Error saving product");
    }
});

const server = createServer(async (req, res) => {
    const request = await customRequest(req);
    const response = customResponse(res);

    const handler = router.find(request.method, request.pathname);

    if (handler) {
        handler(request, response);
        return;
    }

    response.status(404).end("Not found");
});

server.listen(3000, () => {
    console.log(`Server is running on ${HOST}`);
});
