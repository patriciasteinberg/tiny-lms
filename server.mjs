import { createServer } from "node:http";

const HOST = "http://localhost:3000";

const server = createServer((req, res) => {
    
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain");

    const url = new URL(req.url || "/", HOST);
    const color = url.searchParams.get("color");
    const size = url.searchParams.get("size");

    if (req.method === "GET" && url.pathname === "/") {
        res.statusCode = 200;
        res.end("Home");
    } else if (req.method === "POST" && url.pathname === "/products") {
        res.statusCode = 201;
        res.end(`Products: Color=${color}, Size=${size}`);
    } else {
        res.statusCode = 404;
        res.end("Not Found");
    }
});

server.listen(3000, () => {
    console.log(`Server is running on ${HOST}`);  
});