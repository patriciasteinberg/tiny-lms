import { createServer } from "node:http";
import { Router } from "./router.mjs";
import { customRequest } from "./custom-request.mjs";
import { customResponse } from "./custom-response.mjs";
import { readdir, mkdir, writeFile, readFile } from "node:fs/promises";
import {
    createClass,
    createCourse,
    getClasses,
    getCourses,
} from "./database.mjs";

const HOST = "http://localhost:3000";
const router = new Router();

router.get("/", (req, res) => {
    res.status(200).end("Home");
});

router.get("/courses", (req, res) => {
    try {
        const slug = req.query.get("slug");

        const courses = getCourses(slug);

        if (!courses?.length) {
            res.status(404).end("No courses found");
            return;
        }

        res.status(200).end(JSON.stringify(courses));
    } catch (error) {
        res.status(404).end("Course not found");
        return;
    }
});

router.get("/classes", (req, res) => {
    try {
        const slug = req.query.get("slug");
        const courseSlug = req.query.get("courseSlug");

        if (!slug) {
            res.status(400).end("Missing slug");
            return;
        }

        const classes = getClasses(courseSlug, slug);

        if (!classes?.length) {
            res.status(404).end("No classes found");
            return;
        }
        res.status(200).end(JSON.stringify(classes));
    } catch (error) {
        res.status(404).end("No classes found");
        return;
    }
});

router.post("/courses", (req, res) => {
    try {
        const { slug, name, description } = JSON.parse(req.body);

        if (!name || !slug) {
            res.status(400).end("Missing name or slug");
            return;
        }

        createCourse(slug, name, description);

        res.status(201).json({ slug, name, description });
    } catch (error) {
        res.status(500).end("Error saving course");
    }
});

router.post("/classes", (req, res) => {
    try {
        const { slug, name, courseSlug } = JSON.parse(req.body);

        if (!name || !slug || !courseSlug) {
            res.status(400).end("Missing name, slug, or courseSlug");
            return;
        }

        createClass(slug, name, courseSlug);

        res.status(201).json({ slug, name, courseSlug });
    } catch (error) {
        res.status(500).end("Error saving class");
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
