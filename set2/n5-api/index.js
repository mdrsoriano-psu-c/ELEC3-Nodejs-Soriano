// Name: MICA DANIELLE R. SORIANO
// Section: IV-BSIT C
// Activity: N5 - REST-style API
// Date: [Actual date]

const http = require("http");

const books = [
    { id: 1, title: "Learning JavaScript", author: "Anna" },
    { id: 2, title: "Node.js Basics", author: "Mark" },
    { id: 3, title: "Web Development", author: "Jane" }
];

let nextId = 4;

// Send JSON response
function sendJSON(res, status, data) {
    res.setHeader("Content-Type", "application/json");
    res.statusCode = status;
    res.end(JSON.stringify(data, null, 2));
}

// Read request body
async function readBody(req) {
    let body = "";

    for await (const chunk of req) {
        body += chunk;
    }

    return JSON.parse(body);
}

// Handle API requests
async function handleRequest(req, res) {

    const method = req.method;
    const path = new URL(req.url, "http://localhost").pathname;
    const match = path.match(/^\/api\/books\/(\d+)$/);
    const id = match ? Number(match[1]) : null;
    const book = books.find(item => item.id === id);

    // GET - Display all books
    if (method === "GET" && path === "/api/books") {
        return sendJSON(res, 200, books);
    }

    // GET - Display one book
    if (method === "GET" && match) {
        if (!book) {
            return sendJSON(res, 404, {
                message: "Book not found"
            });
        }

        return sendJSON(res, 200, book);
    }

    // POST and PUT
    if (
        (method === "POST" && path === "/api/books") ||
        (method === "PUT" && match)
    ) {

        if (method === "PUT" && !book) {
            return sendJSON(res, 404, {
                message: "Book not found"
            });
        }

        let data;

        try {
            data = await readBody(req);
        } catch {
            return sendJSON(res, 400, {
                message: "Invalid JSON"
            });
        }

        if (!data ||
            typeof data.title !== "string" ||
            typeof data.author !== "string" ||
            !data.title.trim() ||
            !data.author.trim()) {

            return sendJSON(res, 400, {
                message: "Title and author are required"
            });
        }

        // POST - Add book
        if (method === "POST") {
            const newBook = {
                id: nextId++,
                title: data.title,
                author: data.author
            };

            books.push(newBook);

            return sendJSON(res, 201, newBook);
        }

        // PUT - Update book
        book.title = data.title;
        book.author = data.author;

        return sendJSON(res, 200, book);
    }

    // DELETE - Remove book
    if (method === "DELETE" && match) {

        if (!book) {
            return sendJSON(res, 404, {
                message: "Book not found"
            });
        }

        const index = books.findIndex(item => item.id === id);
        books.splice(index, 1);

        return sendJSON(res, 200, {
            message: "Book successfully deleted"
        });
    }

    // Invalid endpoint
    return sendJSON(res, 404, {
        message: "Endpoint not found"
    });
}

const server = http.createServer(handleRequest);

server.listen(8001, () => {
    console.log("MICA DANIELLE R. SORIANO");
    console.log("Section: IV-BSIT C");
    console.log("Books API running at http://localhost:8001");
});