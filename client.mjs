const response = await fetch("http://localhost:3000/products", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({
        name: "belt",
        slug: "belt",
        category: "accessories",
        price: 5.99,
    }),
});

const body = await response.json();
console.log("Response status:", response.status);
console.log("Response body:", body);
