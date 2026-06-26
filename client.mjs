const response = await fetch(
    "http://localhost:3000/products?color=blue&size=L",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
    },
);

const body = await response.json();
console.log("Response status:", response.status);
console.log("Response body:", body);
