# Notes App - Full Stack Application

A full-stack notes management application built with **NestJS** (backend) and **React** (frontend), featuring a RESTful API and a modern user interface.

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Features](#features)

## 🌟 Overview

This is a notes management application that allows users to create, read, update, and delete notes. The application consists of two main parts:

- **Backend**: RESTful API built with NestJS and TypeORM
- **Frontend**: React application with Tailwind CSS for styling

## 🛠 Tech Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **TypeORM** - ORM for TypeScript and JavaScript
- **MySQL** - Relational database
- **TypeScript** - Typed superset of JavaScript

### Frontend
- **React 19** - JavaScript library for building user interfaces
- **Axios** - Promise-based HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **React Scripts** - Configuration and scripts for Create React App

## 📁 Project Structure

```
myNotes-Nest-React/
├── notes-app/
│   └── backend/
│       ├── src/
│       │   ├── notes/
│       │   │   ├── dto/
│       │   │   │   ├── create-note.dto.ts
│       │   │   │   └── update-note.dto.ts
│       │   │   ├── entities/
│       │   │   │   └── note.entity.ts
│       │   │   ├── notes.controller.ts
│       │   │   ├── notes.service.ts
│       │   │   └── notes.module.ts
│       │   ├── app.module.ts
│       │   └── main.ts
│       ├── package.json
│       └── tsconfig.json
└── frontend/
    ├── src/
    │   ├── api.js
    │   ├── App.js
    │   └── index.css
    ├── package.json
    ├── tailwind.config.js
    └── postcss.config.js
```

## ✅ Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MySQL** (v5.7 or higher)
- **Git**

## 📦 Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd myNotes-Nest-React
```

### 2. Install Backend Dependencies

```bash
cd notes-app/backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../../frontend
npm install
```

## ⚙️ Configuration

### Backend Configuration

1. Create a MySQL database named `notes_db`:

```sql
CREATE DATABASE notes_db;
```

2. Update database credentials in `notes-app/backend/src/app.module.ts`:

```typescript
TypeOrmModule.forRoot({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',      // Update with your MySQL username
  password: '',          // Update with your MySQL password
  database: 'notes_db',
  entities: [Note],
  synchronize: true,     // Auto-create tables (disable in production)
})
```

### Frontend Configuration

The frontend API base URL is configured in `frontend/src/api.js`:

```javascript
export default axios.create({
    baseURL: 'http://localhost:3000',
});
```

## 🚀 Running the Application

### Start the Backend Server

```bash
cd notes-app/backend
npm run start:dev
```

The backend server will run on **http://localhost:3000**

### Start the Frontend Application

```bash
cd frontend
npm start
```

The frontend application will run on **http://localhost:3001**

## 🔌 API Endpoints

The backend provides the following RESTful API endpoints:

| Method | Endpoint        | Description              |
|--------|-----------------|--------------------------|
| GET    | `/notes`        | Get all notes            |
| GET    | `/notes/:id`    | Get a single note by ID  |
| POST   | `/notes`        | Create a new note        |
| PATCH  | `/notes/:id`    | Update a note by ID      |
| DELETE | `/notes/:id`    | Delete a note by ID      |

### Example Request Body (POST/PATCH)

```json
{
  "title": "My Note Title",
  "content": "This is the content of my note."
}
```

## ✨ Features

- ✅ Create new notes with title and content
- ✅ View all notes in a list
- ✅ View individual note details
- ✅ Update existing notes
- ✅ Delete notes
- ✅ RESTful API architecture
- ✅ TypeORM integration with MySQL
- ✅ CORS enabled for cross-origin requests
- ✅ Responsive UI with Tailwind CSS
- ✅ Automatic timestamps (createdAt, updatedAt)

## 🔧 Development

### Backend Development

- Run in watch mode: `npm run start:dev`
- Run tests: `npm test`
- Lint code: `npm run lint`
- Format code: `npm run format`

### Frontend Development

- Start dev server: `npm start`
- Build for production: `npm run build`
- Run tests: `npm test`

## 📝 Database Schema

### Note Entity

| Column    | Type      | Description                    |
|-----------|-----------|--------------------------------|
| id        | number    | Primary key, auto-generated    |
| title     | string    | Note title                     |
| content   | text      | Note content                   |
| createdAt | datetime  | Auto-generated creation date   |
| updatedAt | datetime  | Auto-generated update date     |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the UNLICENSED license.

## 👤 Author

Elvis Barjami

---

**Happy Coding! 🚀**


<img width="979" height="500" alt="image" src="https://github.com/user-attachments/assets/aae0e636-c8fe-4b0e-9bbf-2edb4dea60dc" />
