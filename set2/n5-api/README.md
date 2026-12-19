# N5 - REST-style API

**Name:** MICA DANIELLE R. SORIANO
**Section:** IV-BSIT C
**Course:** ELEC 3 - Node.js Programming

## Description

This project is a simple Books REST-style API built using
the Node.js HTTP module. It supports creating, reading,
updating, and deleting book records using an array.

## How to Run

From the repository root:

```powershell
node set2/n5-api/index.js
```

Base URL: http://localhost:8001

## API Endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | /api/books | Display all books | 200 |
| GET | /api/books/:id | Display a specific book | 200 |
| POST | /api/books | Add a new book | 201 |
| PUT | /api/books/:id | Update a book | 200 |
| DELETE | /api/books/:id | Delete a book | 200 |

## Error Handling

The API returns 404 when a book is not found and
400 for invalid JSON or missing required data.

## Screenshots

### GET All Books
![GET All](screenshots/01_get_all.png)

### GET Single Book
![GET One](screenshots/02_get_one.png)

### POST Book
![POST](screenshots/03_post.png)

### PUT Book
![PUT](screenshots/04_put.png)

### DELETE Book
![DELETE](screenshots/05_delete.png)

### Book Not Found
![404 Error](screenshots/06_not_found.png)