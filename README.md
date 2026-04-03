# 🎓 Internship Tracker — Backend API

A clean and lightweight **RESTful API** built with **Node.js**, **Express**, and **MongoDB** to power the Internship Tracker application. It handles full CRUD operations for managing internship applications — from tracking status and deadlines to storing notes and job links.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Data Model](#-data-model)
- [API Endpoints](#-api-endpoints)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Running the Server](#-running-the-server)
- [Error Handling](#-error-handling)

---

## 🌐 Overview

This backend serves as the API layer for the Internship Tracker frontend. It provides endpoints to:

- Add new internship applications
- Retrieve all or individual internship entries
- Update the status, notes, and other fields of an entry
- Delete applications you no longer want to track

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **Node.js** | JavaScript runtime |
| **Express 5** | Web framework & routing |
| **MongoDB** | NoSQL database |
| **Mongoose** | ODM for MongoDB schema & queries |
| **dotenv** | Environment variable management |
| **cors** | Cross-Origin Resource Sharing |
| **nodemon** | Dev server with auto-reload |

---

## 📁 Project Structure

```
track-backend/
├── config/
│   └── db.js                  # MongoDB connection setup
├── controllers/
│   └── internshipController.js # Business logic for all routes
├── middleware/
│   └── errorMiddleware.js     # Centralized error handler
├── models/
│   └── Internship.js          # Mongoose schema & model
├── routes/
│   └── internshipRoutes.js    # Route definitions
├── .env                       # Environment variables (not committed)
├── .gitignore
├── package.json
└── server.js                  # App entry point
```

---

## 🗂 Data Model

Each internship entry follows this schema:

| Field | Type | Required | Default | Notes |
|---|---|---|---|---|
| `company` | `String` | ✅ Yes | — | Name of the company |
| `role` | `String` | ✅ Yes | — | Position / job title |
| `status` | `String` | ❌ No | `Applied` | One of: `Applied`, `Interview`, `Rejected`, `Offer` |
| `dateApplied` | `Date` | ❌ No | `Date.now` | Date the application was submitted |
| `deadline` | `Date` | ❌ No | — | Application deadline |
| `url` | `String` | ❌ No | — | Link to the job posting |
| `notes` | `String` | ❌ No | — | Personal notes about the application |
| `createdAt` | `Date` | Auto | — | Mongoose timestamp |
| `updatedAt` | `Date` | Auto | — | Mongoose timestamp |

---

## 🔌 API Endpoints

Base URL: `http://localhost:5001/api`

### Internships

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/internships` | Fetch all internship entries |
| `POST` | `/api/internships` | Create a new internship entry |
| `GET` | `/api/internships/:id` | Fetch a single entry by ID |
| `PUT` | `/api/internships/:id` | Update an entry by ID |
| `DELETE` | `/api/internships/:id` | Delete an entry by ID |

### Request Body (POST / PUT)

```json
{
  "company": "Google",
  "role": "Software Engineering Intern",
  "status": "Applied",
  "dateApplied": "2026-03-25",
  "deadline": "2026-04-15",
  "url": "https://careers.google.com/...",
  "notes": "Applied via referral"
}
```

### Sample Responses

**GET `/api/internships`**
```json
[
  {
    "_id": "660d1f4e...",
    "company": "Google",
    "role": "Software Engineering Intern",
    "status": "Applied",
    "dateApplied": "2026-03-25T00:00:00.000Z",
    "deadline": "2026-04-15T00:00:00.000Z",
    "url": "https://careers.google.com/...",
    "notes": "Applied via referral",
    "createdAt": "2026-03-25T12:00:00.000Z",
    "updatedAt": "2026-03-25T12:00:00.000Z"
  }
]
```

**Error Response**
```json
{
  "message": "Internship not found",
  "stack": "Error: ..."
}
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) (local instance or [MongoDB Atlas](https://www.mongodb.com/atlas))
- npm

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd track-backend

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env
# Then fill in your values (see below)
```

---

## 🔐 Environment Variables

Create a `.env` file in the root of the project with the following variables:

```env
# MongoDB connection string
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/internship-tracker

# Server port (optional, defaults to 5001)
PORT=5001

# Environment mode
NODE_ENV=development
```

> ⚠️ **Never commit your `.env` file.** It is already listed in `.gitignore`.

---

## ▶️ Running the Server

```bash
# Development mode (with auto-reload via nodemon)
npm run dev

# Production mode
npm start
```

The server will start at: **`http://localhost:5001`**

You should see:
```
MongoDB Connected: <your-cluster-host>
Server running in development mode on port 5001
```

---

## ⚠️ Error Handling

All errors are caught and forwarded to a centralized error handler middleware (`middleware/errorMiddleware.js`).

- **400** — Bad Request (e.g., missing required fields)
- **404** — Resource Not Found
- **500** — Internal Server Error

In `development` mode, the error stack trace is included in the response for easier debugging. In `production`, it is hidden.

---

## 🔗 Related

- **Frontend:** [Internship Tracker Frontend](../track-frontend) — Built with Next.js & Tailwind CSS

---

## 📄 License

This project is licensed under the **ISC License**.
#
