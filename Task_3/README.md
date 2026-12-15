# CodeOrbit Contact Management REST API

A Contact Management REST API built with Node.js and Express.js for Task 3 of the CodeOrbit Tech Backend Development Internship.

## Features
- Create, read, update and delete contacts (CRUD).
- Input validation for name, email, phone and address.
- Appropriate HTTP status codes and JSON responses.
- Separated routes, controllers, service/data layer and error middleware.
- JSON file storage in `data/contacts.json`.
- Centralized handling for malformed JSON and unexpected errors.

## Technologies
- Node.js
- Express.js
- JavaScript (CommonJS)
- JSON file storage
- Nodemon (development)

## Installation and running
1. Open a terminal in this project directory.
2. Install dependencies: `npm install`
3. Start the server: `npm start`
4. Development mode: `npm run dev`

Default base URL: `http://localhost:3000`

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| POST | `/api/contacts` | Create a contact |
| GET | `/api/contacts` | Get all contacts |
| GET | `/api/contacts/:id` | Get a contact by ID |
| PUT | `/api/contacts/:id` | Update a contact |
| DELETE | `/api/contacts/:id` | Delete a contact |

## Create contact example

**POST** `/api/contacts`

Header: `Content-Type: application/json`

```json
{
  "name": "Maaz Raquib",
  "email": "maaz@example.com",
  "phone": "9876543210",
  "address": "India"
}
```

The successful response uses `201 Created` and returns the generated contact ID. Use that ID in subsequent read, update and delete requests.

## Update contact example

**PUT** `/api/contacts/CONTACT_ID`

```json
{
  "phone": "9123456780"
}
```

Update requests can contain one or more of `name`, `email`, `phone` and `address`.

## Validation rules
- `name` is required on creation and must contain at least 2 characters.
- `email` is required on creation and must be a valid email address.
- `phone` is required on creation and must contain 10 to 15 digits (optional leading `+`).
- `address` is optional; if supplied, it must contain at least 3 characters.
- Update requests must include at least one valid field.
- Unknown fields are rejected.

## HTTP status codes
- `200`: Request successful.
- `201`: Contact created.
- `400`: Invalid input or malformed JSON.
- `404`: Contact or route not found.
- `500`: Unexpected server error.

## Data storage
Contact records are stored locally in `data/contacts.json`. The file starts with an empty array. MongoDB is not required.

## Project structure
```text
controllers/contactController.js
data/contacts.json
middleware/errorHandler.js
routes/contactRoutes.js
services/contactService.js
server.js
package.json
README.md
```

## Note
This is an internship learning project intended for local demonstration, not production deployment. Production systems should use a database, authentication and additional operational safeguards.
