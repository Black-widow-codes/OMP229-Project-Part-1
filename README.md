
# MyTask — Personal Task Manager

## COMP229 — Web Application Development
**Project:** Part 1 — Backend API and Database Connection

## Project Overview

MyTask is a personal task management application that allows registered users to manage their tasks through a secure REST API.

The first release focuses on backend functionality, database integration, user authentication, and task management.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt for password hashing
- JavaScript

## Project Structure

- `config/` — Database connection
- `controllers/` — User and task operations
- `middleware/` — Authentication middleware
- `models/` — User and task database models
- `routes/` — API route definitions
- `server.js` — Express application entry point
- `Project Screenshots/` — Backend and database testing evidence

## Installation and Setup

1. Clone the GitHub repository.
2. Open the project folder.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file containing the required MongoDB connection string and JWT secret, using the environment variable names referenced in the source code.
5. Start the backend server:

```bash
node server.js
```

The application runs on port 5000.

## API Endpoints

### User APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/users/register` | Register a user |
| POST | `/api/users/login` | Authenticate a user |
| GET | `/api/users/profile` | Retrieve the authenticated user's profile |
| PUT | `/api/users/profile` | Update the user's profile |
| DELETE | `/api/users/profile` | Delete the user's account |

### Task APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve the authenticated user's tasks |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Protected endpoints require a valid JWT bearer token.

## Implemented Features

- User registration and login
- Password hashing
- JWT authentication
- Protected user profile operations
- Task creation, retrieval, updating, and deletion
- User-specific task access
- MongoDB Atlas persistence
- Unauthorized-access handling

## Testing

The backend APIs were tested using PowerShell HTTP requests.

The `Project Screenshots` folder contains evidence of database connectivity, MongoDB collections, task persistence, authenticated task retrieval, and unauthorized-access handling.

## Project Status

COMP229 Project Part 1 — First functional backend release.

The user interface is represented by wireframes in the External Design Document (EDD) Version 1.

## Project Links

- GitHub: https://github.com/Black-widow-codes/OMP229-Project-Part-1

- Live Application: https://my-task-4y7w.onrender.com

- Trello Board: https://trello.com/b/KBywc6fB/mytask-comp229-agile-project
