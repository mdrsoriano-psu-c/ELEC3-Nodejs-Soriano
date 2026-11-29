
# ELEC 3 - Node.js Programming

## Student Information

- **Full Name:** MICA DANIELLE R. SORIANO
- **Section:** IV-BSIT C
- **Course:** ELEC 3 - Node.js Programming
- **Submission:** Set 1

## Project Overview

This repository contains my self-paced learning activities in Node.js Programming. The activities focus on npm, package management, custom modules, command-line arguments, file system operations, and error handling.

## Set 1 Activities

| Activity | Description | Folder |
|---|---|---|
| N1 | Node.js Setup and npm | [View N1](set1/n1-setup) |
| N2 | Modular Calculator | [View N2](set1/n2-calculator) |
| N3 | File Manager with fs and path | [View N3](set1/n3-file-manager) |

---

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

A command-line calculator that performs arithmetic operations using reusable functions, modules, and command-line arguments.

### Supported Operations

- Addition
- Subtraction
- Multiplication
- Division
- Average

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

## Technologies Used

- Node.js
- npm
- JavaScript
- VSCodium
- Git
- GitHub

## Learning References

- [Node.js Crash Course - Traversy Media](https://www.youtube.com/watch?v=32M1al-Y6Ag)
- [Node.js Official Documentation](https://nodejs.org/docs/latest/api/)

## Author

**MICA DANIELLE R. SORIANO**

IV-BSIT C
