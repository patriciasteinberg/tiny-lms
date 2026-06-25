import { createServer } from "node:http";
import { Router } from "./router.mjs";

const HOST = "http://localhost:3000";
const router = new Router();

router.get("/", (req, res) => {
    res.end("Home");
});

router.get("/products", (req, res) => {
    res.end("Products - Laptop");
});

router.post("/products", (req, res) => {
    res.end("Post - Laptop");
}); 

const server = createServer(async (req, res) => {
    const url = new URL(req.url || "/", HOST);
    const color = url.searchParams.get("color");
    const size = url.searchParams.get("size");
    
    const chunks = [];
    for await (const chunk of req) {
        chunks.push(chunk);
    }
   
    const handler = router.find(req.method, url.pathname);
    
    if (handler) {
        handler(req, res);
        return;
    }

    res.statusCode = 404;
    res.end("Not found");
});

server.listen(3000, () => {
    console.log(`Server is running on ${HOST}`);  
});