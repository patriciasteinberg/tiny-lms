export async function customRequest(req) {
    const HOST = "http://localhost:3000";
    const url = new URL(req.url || "/", HOST);
    req.query = url.searchParams;
    req.pathname = url.pathname;

    const chunks = [];
    for await (const chunk of req) {
        chunks.push(chunk);
    }

    const body = Buffer.concat(chunks).toString("utf-8");
    req.body =
        req.headers["Content-Type"] === "application/json"
            ? JSON.parse(body)
            : body;

    return req;
}
