import { createServer } from "node:http";
import { Router } from "./router.mjs";
import { customRequest } from "./custom-request.mjs";
import { customResponse } from "./custom-response.mjs";

const HOST = "http://localhost:3000";
const router = new Router();

router.get("/", (req, res) => {
    res.status(200).end("Home");
});

router.get("/products", (req, res) => {
    res.status(200).end("Products - Laptop");
});

router.post("/products", (req, res) => {
    const color = req.query.get("color");
    const size = req.query.get("size");
    res.status(201).json({ color, size });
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
