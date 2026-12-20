// Name: MICA DANIELLE R. SORIANO
// Section: IV-BSIT C
// Activity: N4 - Basic HTTP Server
// Updated: December 20, 2026

const http = require("http");

// Creates the website layout
function page(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title}</title>

        <style>
            * {
                box-sizing: border-box;
            }

            body {
                font-family: Arial, sans-serif;
                background-color: #fff0f5;
                color: #c2185b;
                margin: 0;
                text-align: center;
            }

            header {
                background-color: #f8bbd0;
                padding: 25px;
            }

            nav a {
                display: inline-block;
                text-decoration: none;
                color: #ad1457;
                background-color: white;
                margin: 5px;
                padding: 12px 25px;
                border-radius: 25px;
                font-weight: bold;
                transition: 0.3s;
            }

            nav a:hover {
                background-color: #c2185b;
                color: white;
            }

            .container {
                background-color: white;
                max-width: 650px;
                margin: 70px auto;
                padding: 40px 25px;
                border-radius: 20px;
                box-shadow: 0 5px 20px #f8bbd0;
            }

            h1 {
                color: #d81b60;
                font-size: 36px;
            }

            p {
                color: #ad1457;
                font-size: 18px;
                line-height: 1.8;
            }

            footer {
                color: #c2185b;
                padding: 20px;
                font-size: 14px;
            }
        </style>
    </head>

    <body>

        <header>
            <h2>Mica's Personal Website</h2>

            <nav>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
            </nav>
        </header>

        <main class="container">
            <h1>${title}</h1>
            ${content}
        </main>

        <footer>
            Mica Danielle R. Soriano | IV-BSIT C
            <br>
            ELEC 3 - Node.js Programming
        </footer>

    </body>
    </html>
    `;
}

// Creates the HTTP server
const server = http.createServer((req, res) => {

    // Extracts the pathname without query parameters
    const path = new URL(req.url, "http://localhost").pathname;

    res.setHeader("Content-Type", "text/html; charset=utf-8");

    // Home page
    if (path === "/") {
        res.statusCode = 200;

        res.end(page("Welcome to My Website!", `
            <p>Hello! I'm Mica Danielle R. Soriano.</p>
            <p>IV-BSIT C Student</p>
            <p>Welcome to my Node.js personal website.</p>
        `));
    }

    // About page
    else if (path === "/about") {
        res.statusCode = 200;

        res.end(page("About Me", `
            <p>I am a fourth-year Information Technology student.</p>
            <p>I enjoy learning programming, web development,
            and exploring new technologies.</p>
        `));
    }

    // Contact page
    else if (path === "/contact") {
        res.statusCode = 200;

        res.end(page("Contact Me", `
            <p>Thank you for visiting my website!</p>
            <p>Name: Mica Danielle R. Soriano</p>
            <p>Section: IV-BSIT C</p>
        `));
    }

    // 404 error page
    else {
        res.statusCode = 404;

        res.end(page("404 - Page Not Found", `
            <p>Sorry, the page you are looking for does not exist.</p>
            <nav>
                <a href="/">Return to Home</a>
            </nav>
        `));
    }
});

// Starts the server on port 8000
server.listen(8000, () => {
    console.log("MICA DANIELLE R. SORIANO");
    console.log("Section: IV-BSIT C");
    console.log("Server running at http://localhost:8000");
});