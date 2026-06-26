import { createServer } from "node:http";
import { Router } from "./router.mjs";
import { customRequest } from "./custom-request.mjs";

const HOST = "http://localhost:3000";
const router = new Router();

router.get("/", (req, res) => {
    res.end("Home");
});

router.get("/products", (req, res) => {
    res.end("Products - Laptop");
});

router.post("/products", (req, res) => {
    const cor = req.query.get("color");
    const size = req.query.get("size");
    res.end(`Post - Laptop - Color: ${cor}, Size: ${size}`);
});

const server = createServer(async (req, res) => {
    const request = await customRequest(req);

    const handler = router.find(request.method, request.pathname);

    if (handler) {
        handler(request, res);
        return;
    }

    res.statusCode = 404;
    res.end("Not found");
});

server.listen(3000, () => {
    console.log(`Server is running on ${HOST}`);
});
