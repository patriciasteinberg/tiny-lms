const response = await fetch("http://localhost:3000/courses", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({
        name: "Belt History",
        slug: "belt",
        description: "A course about belt history",
    }),
});

if (!response.ok) {
    console.error(
        "Failed to create course:",
        response.status,
        await response.text(),
    );
} else {
    const body = await response.json();
    console.log("Response status:", response.status);
    console.log("Response body:", body);
}
