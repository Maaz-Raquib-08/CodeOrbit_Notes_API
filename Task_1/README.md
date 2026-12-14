# CodeOrbit Notes Management REST API

A beginner-friendly Notes Management REST API built with **Node.js** and **Express.js** for CodeOrbit Tech Backend Development Internship – Task 1.

Users can create, view, update and delete notes. Notes are stored in a local JSON file, so no database setup is required.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON file storage
- Postman (for API testing)
- Nodemon (development utility)

## Features

- Create a note
- View all notes
- View one note by ID
- Update a note
- Delete a note
- Basic input validation
- Appropriate HTTP status codes
- JSON file persistence

## Project Structure

```text
CodeOrbit_Notes_API/
├── controllers/
│   └── noteController.js
├── data/
│   └── notes.json
├── routes/
│   └── noteRoutes.js
├── utils/
│   └── noteStorage.js
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Setup Instructions

### 1. Install prerequisites

Install Node.js (LTS) and a code editor such as Visual Studio Code.

### 2. Download or clone the project

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CodeOrbit_Notes_API
```

If you downloaded the ZIP, extract it and open the `CodeOrbit_Notes_API` folder in VS Code.

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

For normal use:

```bash
npm start
```

For development with automatic restart:

```bash
npm run dev
```

The server runs at:

`http://localhost:3000`

Open `http://localhost:3000/` in a browser to see the API welcome message.

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description | Success status |
|---|---|---|---|
| GET | `/api/notes` | Get all notes | 200 |
| GET | `/api/notes/:id` | Get one note | 200 |
| POST | `/api/notes` | Create a note | 201 |
| PUT | `/api/notes/:id` | Update a note | 200 |
| DELETE | `/api/notes/:id` | Delete a note | 200 |

### Create a note

**POST** `/api/notes`

Select `Body` → `raw` → `JSON` in Postman:

```json
{
  "title": "Java Study",
  "description": "Complete OOP concepts"
}
```

### Get all notes

**GET** `/api/notes`

### Get one note

**GET** `/api/notes/1`

### Update a note

**PUT** `/api/notes/1`

```json
{
  "title": "Java OOP Revision",
  "description": "Revise all four OOP pillars"
}
```

### Delete a note

**DELETE** `/api/notes/1`

## Validation and Error Responses

- `400 Bad Request`: missing/invalid fields or invalid ID.
- `404 Not Found`: note or route does not exist.
- `500 Internal Server Error`: unexpected server-side error.

Both `title` and `description` must be non-empty strings when creating or updating a note.

## Testing with Postman

1. Start the server using `npm start`.
2. Open Postman.
3. Use `http://localhost:3000` as the base URL.
4. Test each endpoint listed above.
5. For POST and PUT, select `Body` → `raw` → `JSON`.
6. Check the response status and JSON body.

## Storage Note

Notes are stored in `data/notes.json`. Data remains available after the server restarts. This simple JSON-file storage is intended for this learning task and is not designed for concurrent production traffic.

## GitHub Repository

Add your repository URL here after creating the GitHub repository.

## Internship

Created as part of the CodeOrbit Tech – Backend Development Internship, Task 1.
