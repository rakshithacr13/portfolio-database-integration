# Project 3 – Database Integration

**Internship Track:** Full Stack Development  
**Database:** MongoDB Atlas  
**Backend:** Node.js, Express.js and Mongoose

## 📌 Project Overview

This project demonstrates how to integrate a backend application with MongoDB Atlas using Mongoose. It focuses on database connectivity, schema design, data validation, and performing CRUD (Create, Read, Update, Delete) operations.

The application manages contact records through REST API endpoints and returns structured JSON responses.

## 🎯 Objective

- Establish a connection between a backend application and MongoDB Atlas.
- Design a database schema using Mongoose.
- Implement CRUD operations.
- Validate incoming data.
- Handle database errors and invalid requests.
- Understand how backend applications store and manage data.

## ✨ Features

- MongoDB Atlas database connectivity.
- Contact schema with field validation.
- Create new contact records.
- Retrieve all contact records.
- Retrieve individual records using their ID.
- Update existing records.
- Delete contact records.
- JSON-based API responses.
- Error handling for common database operations.

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- REST API
- Postman
- Git and GitHub

## 📁 Project Structure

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

## ⚙️ Setup and Installation

### Requirements

- Node.js and npm
- MongoDB Atlas account
- Postman (for API testing)

### Steps

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open the terminal.
4. Install the dependencies:

```bash
npm install
```

5. Create a `.env` file in the project root.
6. Copy the variable names from `.env.example`.
7. Add your MongoDB Atlas connection URI to `MONGODB_URI`.
8. Start the application:

```bash
npm run dev
```

The API runs at:

`http://localhost:5000`

## 🔗 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API status |
| POST | `/api/contact` | Create a contact |
| GET | `/api/contact` | Read all contacts |
| GET | `/api/contact/:id` | Read one contact |
| PUT | `/api/contact/:id` | Update a contact |
| DELETE | `/api/contact/:id` | Delete a contact |

## 🧪 Example POST Request

**Endpoint:** `/api/contact`

**Method:** `POST`

**Body (JSON):**

```json
{
  "name": "Test User",
  "email": "testuser@example.com",
  "subject": "Database Integration Test",
  "message": "Testing MongoDB CRUD operations."
}
```

## 🔄 CRUD Operations

| Operation | Description |
|---|---|
| Create | Stores a new contact record in MongoDB |
| Read | Retrieves all contacts or a specific contact |
| Update | Modifies an existing contact record |
| Delete | Removes a contact record from the database |

The CRUD operations were tested using Postman.

## 🔐 Security Notes

- Never upload `.env` to GitHub.
- Keep MongoDB credentials and API keys private.
- Use authentication and authorization to protect administrative operations.
- Configure database access securely.

## 📚 Learning Outcomes

- Understanding MongoDB database connectivity.
- Working with Mongoose schemas and models.
- Implementing REST API CRUD operations.
- Handling database requests and responses.
- Testing backend APIs using Postman.

## 👩‍💻 Developer

**Rakshitha C R**

- GitHub: https://github.com/rakshithacr13
- LinkedIn: https://www.linkedin.com/in/rakshitha-c-r-27858b335
- Email: rakshithacr8088@gmail.com

---

*This project demonstrates practical learning in database integration, backend development, and CRUD operations as part of the Full Stack Development internship track.*
