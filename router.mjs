export class Router {
    routes = {
        GET: {},
        POST: {},
    };
    get(path, handler) {
        this.routes["GET"][path] = handler;
    }
    post(path, handler) {
        this.routes["POST"][path] = handler;
    }
    find(method, path) {
        return this.routes[method]?.[path] || null;
    }
}
