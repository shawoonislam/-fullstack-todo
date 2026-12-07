# Fullstack Todo (React + Node + Express + MongoDB)

## Setup
1. MongoDB lagbe — local MongoDB, ba MongoDB Atlas er connection string.
   `server/.env` e `MONGO_URI` ar `JWT_SECRET` set korun (`.env.example` dekhun).
2. Backend:
   ```
   cd server
   npm install
   npm run dev      # http://localhost:5000
   ```
3. Frontend (arekta terminal e):
   ```
   cd client
   npm install
   npm run dev      # http://localhost:5173
   ```

## Auth
JWT based. `POST /api/auth/register` `{ name, email, password }` ba `POST /api/auth/login` `{ email, password }` → `{ token, user }`.
Todo route gulote header lagbe: `Authorization: Bearer <token>`. `GET /api/auth/me` current user dey.
Protiti user shudhu nijer todo dekhte/edit korte pare.

## API (todo — login lagbe)
| Method | Route                  | Kaj                    |
|--------|------------------------|------------------------|
| GET    | /api/todos             | sob todo               |
| POST   | /api/todos             | notun todo `{ title, priority?, dueDate? }` |
| PATCH  | /api/todos/:id         | `{ title?, completed?, priority?, dueDate? }` |
| DELETE | /api/todos/:id         | ekta todo delete       |
| DELETE | /api/todos/completed   | completed gulo delete  |

`priority`: `low` | `medium` (default) | `high`. `dueDate`: `YYYY-MM-DD`, ba `null` dile due date muche jay.

## Features
- Register / login (JWT), protiti user er alada todo
- Todo add, edit (double-click ba ✎), complete, delete, clear completed
- Priority (low/medium/high) ar due date; due date par hoye gele "Overdue" lal rong e dekhay
- Search, filter (All/Active/Completed), sort (Newest / Due date / Priority)
