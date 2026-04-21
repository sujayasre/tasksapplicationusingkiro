# Tasks Application

A full-stack task management application built with the MERN stack (MongoDB, Express.js, React, Node.js) using Kiro AI-powered development environment.

## Tech Stack

**Backend**
- Node.js with Express.js 5
- MongoDB with Mongoose 9
- RESTful API with pagination, filtering, and validation

**Frontend**
- React 19 with Vite
- Custom hooks for data fetching
- Responsive dashboard UI

## Project Structure

```
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   └── taskController.js      # Route handlers
├── middleware/
│   └── errorHandler.js        # Centralized error handling
├── models/
│   └── Task.js                # Mongoose task schema
├── routes/
│   └── taskRoutes.js          # API route definitions
├── services/
│   └── taskService.js         # Business logic layer
├── scripts/
│   └── seed.js                # Database seeder
├── server.js                  # Express app entry point
└── client/
    └── src/
        ├── components/
        │   ├── Dashboard.jsx  # Main dashboard view
        │   ├── TaskCard.jsx   # Individual task display
        │   └── TaskForm.jsx   # Task create/edit form
        ├── hooks/
        │   └── useTasks.js    # Task data fetching hook
        ├── services/
        │   └── api.js         # API client
        ├── App.jsx
        └── main.jsx
```

## API Endpoints

| Method | Endpoint          | Description              |
|--------|-------------------|--------------------------|
| GET    | /api/tasks        | List tasks (paginated)   |
| GET    | /api/tasks/:id    | Get a single task        |
| POST   | /api/tasks        | Create a new task        |
| PUT    | /api/tasks/:id    | Update a task            |
| DELETE | /api/tasks/:id    | Delete a task            |

**Query Parameters** (GET /api/tasks):
- `page` — Page number (default: 1)
- `limit` — Results per page (default: 10)
- `status` — Filter by status: `pending`, `in-progress`, `completed`
- `priority` — Filter by priority: `low`, `medium`, `high`

**Response Format**:
```json
{ "success": true, "data": [...], "total": 25, "page": 1, "limit": 10 }
```

## Task Schema

| Field       | Type   | Default     | Options                              |
|-------------|--------|-------------|--------------------------------------|
| title       | String | required    |                                      |
| description | String | `""`        |                                      |
| status      | String | `pending`   | `pending`, `in-progress`, `completed`|
| priority    | String | `medium`    | `low`, `medium`, `high`              |
| createdAt   | Date   | auto        |                                      |
| updatedAt   | Date   | auto        |                                      |

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB running locally on port 27017

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/sujayasre/tasksapplicationusingkiro.git
   cd tasksapplicationusingkiro
   ```

2. Create a `.env` file in the project root:
   ```
   MONGODB_URI=mongodb://localhost:27017/tasks
   PORT=3000
   ```

3. Install dependencies:
   ```bash
   npm install
   cd client && npm install
   ```

4. (Optional) Seed the database:
   ```bash
   node scripts/seed.js
   ```

5. Start the backend server:
   ```bash
   node server.js
   ```

6. Start the frontend dev server:
   ```bash
   cd client
   npm run dev
   ```

The backend runs on `http://localhost:3000` and the frontend on `http://localhost:5173`.

## Built With Kiro

This project was developed using [Kiro](https://kiro.dev), an AI-powered development environment. The `.kiro/` directory contains:

- **Custom agents** — Specialized backend and frontend agents for code generation
- **Steering files** — Coding standards and best practices for consistent development
- **MCP integrations** — MongoDB, Context7, and browser DevTools connections
