# Project 3 – Database Integration

**Internship track:** Full Stack Development  
**Database:** MongoDB Atlas  
**Backend:** Node.js, Express.js and Mongoose

## Objective

Connect a backend application to a database, design a simple schema, perform CRUD operations, and handle stored data reliably.

## Features

- Connects to MongoDB using Mongoose.
- Defines a Contact schema with validation.
- Creates contact records.
- Reads all records or one record by ID.
- Updates a record.
- Deletes a record.
- Returns JSON responses and handles common errors.

## Project structure

```text
portfolio-database-integration/
├── config/
│   └── db.js
├── models/
│   └── Contact.js
├── routes/
│   └── contactRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Setup

1. Install Node.js.
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Create a file named `.env` in the project root.
5. Copy the example variable names from `.env.example` into `.env`.
6. Add your own MongoDB Atlas connection URI to `MONGODB_URI`. Do not commit `.env`.
7. Run `npm run dev`.

The API starts on `http://localhost:5000` unless another `PORT` is supplied.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API status |
| POST | `/api/contact` | Create a contact |
| GET | `/api/contact` | Read all contacts |
| GET | `/api/contact/:id` | Read one contact |
| PUT | `/api/contact/:id` | Update a contact |
| DELETE | `/api/contact/:id` | Delete a contact |

### Example POST body

```json
{
  "name": "Test User",
  "email": "testuser@example.com",
  "subject": "Database test",
  "message": "Testing MongoDB CRUD operations."
}
```

## Security note

This is a learning/demo project. Before exposing administrative read, update, or delete operations publicly, protect them with authentication and authorization. Never upload `.env`, database passwords, or API keys to GitHub.

## Submission note

This is a standalone learning copy of the database integration work. Compare it with the working internship backend before deployment. The original portfolio frontend and backend folders are not modified by this package.
