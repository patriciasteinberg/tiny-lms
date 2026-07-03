import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("./lms.sqlite");

db.exec(`
    PRAGMA foreign_keys = 1;
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;

    PRAGMA cache_size = 2000;
    PRAGMA busy_timeout = 5000;
    PRAGMA temp_store = MEMORY;
`);

db.exec(/*sql*/ `
    CREATE TABLE IF NOT EXISTS "courses" (
        "id" INTEGER PRIMARY KEY,
        "slug" TEXT NOT NULL COLLATE NOCASE UNIQUE,
        "name" TEXT NOT NULL,
        "description" TEXT NOT NULL
    ) STRICT;
`);

db.exec(/*sql*/ `
    CREATE TABLE IF NOT EXISTS "classes" (
        "id" INTEGER PRIMARY KEY,
        "course_id" INTEGER NOT NULL,
        "slug" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        FOREIGN KEY ("course_id") REFERENCES "courses" ("id"),
        UNIQUE ("course_id", "slug")
    ) STRICT;
`);

export const getCourses = (slug) => {
    if (!slug) {
        const courses = db.prepare(/*sql*/ `SELECT * FROM "courses"`).all();
        return courses;
    }

    const course = db
        .prepare(/*sql*/ `SELECT * FROM "courses" WHERE "slug" = ?`)
        .get(slug);

    return course ? [course] : [];
};

export const getClasses = (courseSlug, slug) => {
    try {
        if (!slug) {
            const classes = db.prepare(/*sql*/ `SELECT * FROM "classes"`).all();
            return classes;
        }

        const classItem = db
            .prepare(
                /*sql*/ `SELECT * FROM "classes" WHERE "course_id" = (SELECT "id" FROM "courses" WHERE "slug" = ?) AND "slug" = ?`,
            )
            .get(courseSlug, slug);

        return classItem ? [classItem] : [];
    } catch (error) {
        console.error("Error retrieving classes:", error);
        throw error;
    }
};

export const createCourse = (slug, name, description) => {
    try {
        db.prepare(
            /*sql*/ `
                INSERT OR IGNORE INTO "courses"
                    ("slug", "name", "description")
                VALUES
                    (?, ?, ?)
            `,
        ).run(slug, name, description);
    } catch (error) {
        console.error("Error creating course:", error);
        throw error;
    }
};

export const createClass = (slug, name, courseSlug) => {
    try {
        db.prepare(
            /*sql*/ `
                INSERT OR IGNORE INTO "classes"
                ("slug", "name", "course_id")
            VALUES
                (?, ?, (SELECT "id" FROM "courses" WHERE "slug" = ?))
        `,
        ).run(slug, name, courseSlug);
    } catch (error) {
        console.error("Error creating class:", error);
        throw error;
    }
};
