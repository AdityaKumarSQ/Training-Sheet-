



# Day 4 Tasks Readme 

# Node.js File System (fs) Module

## Overview
This practical demonstrates file and directory operations using the Node.js built-in `fs` module with asynchronous functions and Promises.

## Technologies Used
- Node.js
- JavaScript
- File System (`fs/promises`) Module

## Operations Covered

| Operation | Description |
|---|---|
| Read Single File | Read content from one file using `readFile()`. |
| Read Multiple Files | Read multiple files simultaneously using `Promise.all()`. |
| Write File | Create or overwrite a file using `writeFile()`. |
| Append File | Add new content without deleting existing data using `appendFile()`. |
| Delete File | Delete a file using `unlink()`. |
| Create Directory | Create a folder using `mkdir()`. |
| Delete Directory | Delete a folder using `rm()` with recursive options. |

## Project Structure

```text
project/
│
├── data/
│   ├── data1.txt
│   ├── data2.txt
│   └── data3.txt
│
├── index.js
└── package.json
```

## Installation

No external package is required. The `fs` module is built into Node.js.

```javascript
import fs from "fs/promises";
```

## Run the Project

```bash
node index.js
```

Uncomment the operation you want to execute before running the file.

## Important Methods

- `fs.readFile()` – Read file content.
- `fs.writeFile()` – Write or overwrite file content.
- `fs.appendFile()` – Append new content.
- `fs.unlink()` – Delete a file.
- `fs.mkdir()` – Create a directory.
- `fs.stat()` – Get file or directory information.
- `fs.rm()` – Remove a directory or file.

## Learning Outcome

Learned how to perform asynchronous file handling, manage multiple files using `Promise.all()`, and create, modify, read, and delete files and directories using Node.js.

# File Upload Using Multer in Node.js & Express

## Overview

This project demonstrates how to upload files using **Multer** in Node.js and Express.js. Uploaded files are stored on the server using disk storage. It also includes file type validation and static file serving.

## Technologies Used

- Node.js
- Express.js
- Multer
- JavaScript (ES Modules)

## Features

- Upload files using Multer.
- Store uploaded files in the server's `uploads` directory.
- Validate file types (JPG, JPEG, PNG).
- Restrict file size to 5 MB.
- Generate unique filenames.
- Serve uploaded files as static resources.
- Access uploaded files directly through browser URLs.

## Project Structure

```text
project/
│
├── route/
│   └── multer.route.js
│
├── uploads/
│   └── (uploaded files)
│
├── multer.js
├── app.js
├── package.json
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project folder

```bash
cd project
```

### 3. Install dependencies

```bash
npm install
npm install express multer
```

### 4. Start the server

```bash
npm run dev
```

Or:

```bash
node app.js
```

## API Endpoint

### Upload File

**POST** `/api/upload`

This endpoint accepts an image file and saves it inside the `uploads` directory.

### Postman Configuration

1. Open Postman.
2. Select the POST method.
3. Enter the URL:

```text
http://localhost:3000/api/upload
```

4. Select Body → form-data.
5. Add the following field:

| Key | Type | Value |
|---|---|---|
| image | File | Select an image |

6. Click Send.

## File Validation

The application accepts the following image formats:

- JPG
- JPEG
- PNG

Maximum file size: **5 MB**.

Other file types are rejected with an error message.

## Static File Serving

Express static middleware makes uploaded files accessible through browser URLs.

```javascript
app.use("/uploads", express.static(path.resolve("uploads")));
```

For example, if the uploaded filename