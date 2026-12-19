# ELEC 3 - Node.js Programming

## Student Information

- **Full Name:** MICA DANIELLE R. SORIANO
- **Section:** IV-BSIT C
- **Course:** ELEC 3 - Node.js Programming
- **Submission:** Set 1 and Set 2

## Project Overview

This repository contains my self-paced learning activities in Node.js Programming for Set 1 and Set 2.

The activities focus on npm, package management, custom modules, command-line arguments, file system operations, error handling, HTTP servers, REST-style APIs, middleware, and API testing using Postman.

## Set 1 Activities

| Activity | Description | Folder |
|---|---|---|
| N1 | Node.js Setup and npm | [View N1](set1/n1-setup) |
| N2 | Modular Calculator | [View N2](set1/n2-calculator) |
| N3 | File Manager with fs and path | [View N3](set1/n3-file-manager) |

## Set 2 Activities

| Activity | Description | Folder |
|---|---|---|
| N4 | Basic HTTP Server | [View N4](set2/n4-server) |
| N5 | REST-style API | [View N5](set2/n5-api) |
| N6 | Middleware and API Testing | [View N6](set2/n6-middleware) |

---

# SET 1

## N1 - Node.js Setup and npm

This activity demonstrates Node.js installation, npm package management, package.json configuration, dependencies, and npm scripts.

### How to Run

From the repository root:

```powershell
cd set1/n1-setup
npm ci
npm start
```

### Written Answers

[View N1 Answers](set1/n1-setup/N1_answers.docx)

### Screenshots

#### Version Check

![Version Check](set1/n1-setup/screenshots/01_version_check.png)

#### Package Configuration

![Package JSON](set1/n1-setup/screenshots/02_package_json.png)

#### Program Output

![NPM Start](set1/n1-setup/screenshots/03_npm_start.png)

---

## N2 - Modular Calculator

A command-line calculator that performs arithmetic operations using reusable functions, custom modules, and command-line arguments.

### Supported Operations

- Addition
- Subtraction
- Multiplication
- Division
- Average
- Error handling

### How to Run

From the repository root:

```powershell
cd set1/n2-calculator
node index.js add 12 8
node index.js subtract 20 5
node index.js multiply 6 4
node index.js divide 100 5
node index.js average 90 95 85
```

### Screenshots

#### Addition

![Addition](set1/n2-calculator/screenshots/01_addition.png)

#### Subtraction

![Subtraction](set1/n2-calculator/screenshots/02_subtraction.png)

#### Multiplication

![Multiplication](set1/n2-calculator/screenshots/03_multiplication.png)

#### Division

![Division](set1/n2-calculator/screenshots/04_division.png)

#### Average

![Average](set1/n2-calculator/screenshots/05_average.png)

#### Division by Zero

![Division by Zero](set1/n2-calculator/screenshots/06_division_by_zero.png)

#### Unknown Operation

![Unknown Operation](set1/n2-calculator/screenshots/07_unknown_operation.png)

#### Invalid Number

![Invalid Number](set1/n2-calculator/screenshots/08_invalid_number.png)

---

## N3 - File Manager with fs and path

A command-line file manager that uses the built-in fs and path modules to manage text files.

### Features

- Create text files
- Read file contents
- Update existing files
- Delete files
- List stored files
- Handle missing file errors

### How to Run

From the repository root:

```powershell
cd set1/n3-file-manager
node index.js create demo.txt "Hello from Mica"
node index.js read demo.txt
node index.js update demo.txt "Node.js Activity"
node index.js list
node index.js delete demo.txt
```

### Screenshots

#### Create Files

![Create Files](set1/n3-file-manager/screenshots/01_create_files.png)

#### Read File

![Read File](set1/n3-file-manager/screenshots/02_read_file.png)

#### Update File

![Update File](set1/n3-file-manager/screenshots/03_update_file.png)

#### Delete File

![Delete File](set1/n3-file-manager/screenshots/04_delete_file.png)

#### List Files

![List Files](set1/n3-file-manager/screenshots/05_list_files.png)

#### Read Missing File

![Missing File](set1/n3-file-manager/screenshots/06_read_missing_file.png)

#### Delete Missing File

![Delete Missing File](set1/n3-file-manager/screenshots/07_delete_missing_file.png)

---

# SET 2

## N4 - Basic HTTP Server

A pink-themed personal website built using the built-in Node.js HTTP module. It demonstrates HTTP requests, responses, routing, status codes, and content-type headers.

### Features

- Pink-themed personal website
- Home page
- About page
- Contact page
- Navigation menu
- 404 error handling

### How to Run

From the repository root:

```powershell
node set2/n4-server/index.js
```

### Website Routes

| Route | Description | Status Code |
|---|---|---|
| / | Home Page | 200 |
| /about | About Page | 200 |
| /contact | Contact Page | 200 |
| /test | Page Not Found | 404 |

Server URL: http://localhost:8000

### Screenshots

#### Home Page

![Home](set2/n4-server/screenshots/01_home.png)

#### About Page

![About](set2/n4-server/screenshots/02_about.png)

#### Contact Page

![Contact](set2/n4-server/screenshots/03_contact.png)

#### 404 Error Page

![404 Error](set2/n4-server/screenshots/04_not_found.png)

---

## N5 - REST-style API

A Books REST-style API built using the Node.js HTTP module. The application performs CRUD operations using an array to temporarily store book records.

### Features

- Display all books
- Display a specific book
- Add a new book
- Update an existing book
- Delete a book
- JSON responses
- Input validation
- Error handling

### How to Run

From the repository root:

```powershell
node set2/n5-api/index.js
```

Base URL: http://localhost:8001

### API Endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | /api/books | Display all books | 200 |
| GET | /api/books/:id | Display a specific book | 200 |
| POST | /api/books | Add a new book | 201 |
| PUT | /api/books/:id | Update a book | 200 |
| DELETE | /api/books/:id | Delete a book | 200 |

### Documentation

[View N5 API Documentation](set2/n5-api/README.md)

### Screenshots

#### GET All Books

![GET All](set2/n5-api/screenshots/01_get_all.png)

#### GET Single Book

![GET One](set2/n5-api/screenshots/02_get_one.png)

#### POST - Add Book

![POST](set2/n5-api/screenshots/03_post.png)

#### PUT - Update Book

![PUT](set2/n5-api/screenshots/04_put.png)

#### DELETE - Remove Book

![DELETE](set2/n5-api/screenshots/05_delete.png)

#### Book Not Found

![Book Not Found](set2/n5-api/screenshots/06_not_found.png)

---

## N6 - Middleware and API Testing

An extended version of the Books REST-style API that implements custom logger middleware and JSON middleware.

The application demonstrates the request-response cycle, middleware execution, and API endpoint testing using Postman.

### Features

- Custom logger middleware
- HTTP method and URL logging
- Date and time logging
- JSON middleware
- Middleware execution using next()
- CRUD operations
- Postman API testing

### Middleware Flow

```text
Client Request
      |
Logger Middleware
      |
JSON Middleware
      |
Route Handler
      |
JSON Response
```

### How to Run

From the repository root:

```powershell
node set2/n6-middleware/index.js
```

Base URL: http://localhost:8002

### API Endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | /api/books | Display all books | 200 |
| GET | /api/books/:id | Display a specific book | 200 |
| POST | /api/books | Add a new book | 201 |
| PUT | /api/books/:id | Update a book | 200 |
| DELETE | /api/books/:id | Delete a book | 200 |

### Written Explanation

[View N6 Answers](set2/n6-middleware/N6_answers.docx)

### Screenshots

#### GET All Books

![GET All](set2/n6-middleware/screenshots/01_get_all.png)

#### GET Single Book

![GET One](set2/n6-middleware/screenshots/02_get_one.png)

#### POST - Add Book

![POST](set2/n6-middleware/screenshots/03_post.png)

#### PUT - Update Book

![PUT](set2/n6-middleware/screenshots/04_put.png)

#### DELETE - Remove Book

![DELETE](set2/n6-middleware/screenshots/05_delete.png)

#### Logger Middleware Output

![Logger Middleware](set2/n6-middleware/screenshots/06_logger.png)

---

## Technologies Used

- Node.js
- npm
- JavaScript
- HTML
- CSS
- VSCodium
- Postman
- Git
- GitHub

## Learning References

- [Node.js Crash Course - Traversy Media](https://www.youtube.com/watch?v=32M1al-Y6Ag)
- [Node.js Official Documentation](https://nodejs.org/docs/latest/api/)

## Author

**MICA DANIELLE R. SORIANO**

IV-BSIT C

ELEC 3 - Node.js Programming