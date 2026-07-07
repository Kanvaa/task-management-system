# Task Management System

A full-stack task management application with **JWT authentication**, **productivity analytics dashboard**, and a **modern glassmorphism UI** — built with Spring Boot + React, deployed on Render + Vercel.

## 🌐 Live Demo

| Component | URL |
|-----------|-----|
| **Frontend** | [task-management-system-wbzk.vercel.app](https://task-management-system-wbzk.vercel.app) |
| **Backend API** | [task-management-system-f3zf.onrender.com](https://task-management-system-f3zf.onrender.com/api/tasks) |

> **Note:** Render free tier spins down after 15 min of inactivity. First request may take ~30s.

## ✨ Features

- 🔐 **User Authentication** — Register/Login with JWT tokens, password hashing (BCrypt)
- 📋 **Task Management** — Full CRUD (Create, Read, Update status, Delete)
- 📊 **Productivity Analytics** — Dashboard with stats, pie chart, and completion rate
- 🎨 **Modern UI** — Glassmorphism cards, gradient backgrounds, smooth animations
- 🔒 **User-Scoped Data** — Each user only sees their own tasks
- 📱 **Responsive Design** — Works on desktop and mobile

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Java 17, Spring Boot 3.2.5, Spring Security, Spring Data JPA |
| **Auth** | JWT (jjwt 0.12.5), BCrypt password hashing |
| **Database** | PostgreSQL (production), H2 in-memory (development) |
| **Frontend** | React 18, React Router v6, Recharts |
| **Styling** | Plain CSS — glassmorphism, gradients, Inter font |
| **Testing** | JUnit 5, Mockito (6 tests) |
| **Deployment** | Render (backend + PostgreSQL), Vercel (frontend) |

## 📁 Project Structure

```
task-management-system/
├── backend/
│   ├── Dockerfile                          → Docker multi-stage build
│   ├── Procfile                            → Render start command
│   ├── pom.xml
│   └── src/main/java/com/taskmanager/
│       ├── config/
│       │   ├── JwtUtil.java                → JWT generation & validation
│       │   ├── JwtAuthFilter.java          → Request filter for JWT
│       │   └── SecurityConfig.java         → Spring Security + CORS
│       ├── controller/
│       │   ├── AuthController.java         → POST /api/auth/register & /login
│       │   ├── TaskController.java         → CRUD endpoints (auth required)
│       │   └── AnalyticsController.java    → GET /api/analytics/summary
│       ├── model/
│       │   ├── Task.java                   → Task entity (with userId)
│       │   ├── TaskStatus.java             → PENDING, IN_PROGRESS, DONE
│       │   └── User.java                   → User entity
│       ├── repository/
│       │   ├── TaskRepository.java
│       │   └── UserRepository.java
│       ├── service/
│       │   ├── TaskService.java            → User-scoped task operations
│       │   └── AuthService.java            → Register/login logic
│       └── exception/                      → Custom exceptions + handler
├── frontend/
│   ├── vercel.json                         → Vercel SPA config
│   └── src/
│       ├── api/taskApi.js                  → API calls with JWT headers
│       ├── context/AuthContext.js           → Auth state (localStorage)
│       ├── components/
│       │   ├── Sidebar.js                  → Navigation sidebar
│       │   ├── ProtectedRoute.js           → Auth guard
│       │   ├── TaskForm.js, TaskList.js, TaskItem.js
│       └── pages/
│           ├── LoginPage.js                → Login with gradient bg
│           ├── RegisterPage.js             → Registration (min 6 char pw)
│           ├── Dashboard.js                → Analytics + charts
│           └── TasksPage.js                → Task CRUD interface
├── .env.example                            → All environment variables
├── netlify.toml                            → Netlify config (alternative)
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Maven
- Node.js 18+ & npm

### 1. Run the Backend
```bash
cd backend
mvn spring-boot:run
```
Starts on `http://localhost:8080` with H2 in-memory database (dev profile).

### 2. Run the Frontend
```bash
cd frontend
npm install
npm start
```
Opens `http://localhost:3000`.

### 3. Use the App
1. **Register** a new account (min 6 character password)
2. **Login** with your credentials
3. **Dashboard** — view your productivity stats
4. **Tasks** — add, update status, delete tasks
5. **Logout** from the sidebar

### Run Tests
```bash
cd backend
mvn test
```
All 6 tests should pass (JUnit 5 + Mockito).

## 🔌 REST API

### Auth (no token required)
| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | `{username, email, password}` | Create account, returns JWT |
| POST | `/api/auth/login` | `{username, password}` | Login, returns JWT |

### Tasks (requires `Authorization: Bearer <token>`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (user-scoped) |
| GET | `/api/tasks/{id}` | Get task by ID |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/{id}` | Update a task |
| PATCH | `/api/tasks/{id}/status` | Update task status |
| DELETE | `/api/tasks/{id}` | Delete a task |

### Analytics (requires `Authorization: Bearer <token>`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/analytics/summary` | Get task stats (total, completed, pending, in-progress, completion rate) |

## 🌍 Deployment

See [.env.example](.env.example) for all required environment variables.

| Platform | Service | Config |
|----------|---------|--------|
| **Render** | Backend (Docker) | Root Dir: `backend`, env vars for DB + JWT + CORS |
| **Render** | PostgreSQL | Free managed instance |
| **Vercel** | Frontend | Root Dir: `frontend`, env var: `REACT_APP_API_URL` |

## 📜 License

© 2026 Kanvadithya Ganapathi Tigulla. All rights reserved.
