# Task Management Application

A full-stack task management web app: create, update, delete, and track tasks, with user authentication.

## Stack
- **Frontend:** React (Vite) + React Router + Axios
- **Backend:** Node.js + Express + MongoDB (Mongoose)
- **Auth:** JWT-based authentication with bcrypt password hashing

## Features
- User registration & login (JWT auth)
- CRUD operations for tasks (title, description, status, priority, due date)
- Filter tasks by status, priority, and search by title
- Responsive design for desktop and mobile

---

## 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
- `MONGO_URI` — your MongoDB connection string (local or MongoDB Atlas)
- `JWT_SECRET` — any long random string

Run the server:
```bash
npm run dev    # uses nodemon (auto-restart)
# or
npm start
```
Server runs at `http://localhost:5000`.

### API Endpoints
| Method | Endpoint              | Description           | Auth |
|--------|-----------------------|------------------------|------|
| POST   | /api/auth/register     | Register new user      | No   |
| POST   | /api/auth/login         | Login, returns JWT      | No   |
| GET    | /api/auth/me             | Get current user        | Yes  |
| GET    | /api/tasks               | List tasks (supports `?status=&priority=&search=`) | Yes |
| POST   | /api/tasks               | Create task             | Yes  |
| GET    | /api/tasks/:id           | Get single task          | Yes  |
| PUT    | /api/tasks/:id           | Update task              | Yes  |
| DELETE | /api/tasks/:id           | Delete task              | Yes  |

---

## 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env` if your backend isn't on `http://localhost:5000`.

Run dev server:
```bash
npm run dev
```
App runs at `http://localhost:5173`.

---

## 3. Usage
1. Start MongoDB (local `mongod`, or use a MongoDB Atlas URI in `.env`).
2. Start the backend (`npm run dev` in `/backend`).
3. Start the frontend (`npm run dev` in `/frontend`).
4. Open `http://localhost:5173`, register a new account, and start managing tasks.

---

## Notes / Next Steps
- Real-time updates (WebSockets) were intentionally skipped per requirements — can be added later with `socket.io`.
- For production: set `NODE_ENV=production`, use a strong `JWT_SECRET`, enable HTTPS, and restrict CORS origins.
- Consider adding pagination, task categories/tags, and email reminders for due dates as enhancements.
