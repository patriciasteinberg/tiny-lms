const response = await fetch(
    "http://localhost:3000/products?color=blue&size=L",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
    },
);

const body = await response.text();
