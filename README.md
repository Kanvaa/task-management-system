# Task Management System

A full-stack task management application with **user authentication**, **productivity analytics**, and a **modern UI** — built with Spring Boot + React, deployed on Render + Vercel.

## 🌐 Live Demo

| Component | URL |
|-----------|-----|
| **Frontend** | [task-management-system-wbzk.vercel.app](https://task-management-system-wbzk.vercel.app) |
| **Backend API** | [task-management-system-f3zf.onrender.com](https://task-management-system-f3zf.onrender.com/api/tasks) |

> **Note:** Render free tier spins down after 15 min of inactivity. First request may take ~30s.

## ✨ Features

- 🔐 **User Authentication** — Register & Login with JWT tokens, encrypted passwords
- 📋 **Task Management** — Create, Read, Update status, Delete tasks
- 📊 **Productivity Analytics** — Dashboard with task stats, pie chart, and completion rate
- 🎨 **Modern UI** — Clean design with smooth animations and responsive layout
- 🔒 **User-Scoped Data** — Each user only sees their own tasks

## 🛠 Tech Stack

**Backend:**
- Java 17, Spring Boot 3.2.5, Spring Security, Spring Data JPA
- JWT (JSON Web Tokens) for authentication
- BCrypt for password hashing
- PostgreSQL (production), H2 in-memory (development)
- JUnit 5 + Mockito for testing

**Frontend:**
- React 18, React Router v6
- Recharts (for pie chart on dashboard)
- Plain CSS (custom styling, no UI library)

**Deployment:**
- Render (backend + managed PostgreSQL)
- Vercel (frontend)

## 📁 Project Structure

```
task-management-system/
├── backend/
│   ├── Dockerfile
│   ├── Procfile
│   ├── pom.xml
│   └── src/main/java/com/taskmanager/
│       ├── config/
│       │   ├── JwtUtil.java                → JWT token generation & validation
│       │   ├── JwtAuthFilter.java          → Extracts JWT from request headers
│       │   └── SecurityConfig.java         → Security rules & CORS config
│       ├── controller/
│       │   ├── AuthController.java         → Register & Login endpoints
│       │   ├── TaskController.java         → Task CRUD endpoints
│       │   └── AnalyticsController.java    → Task stats endpoint
│       ├── model/
│       │   ├── Task.java                   → Task entity
│       │   ├── TaskStatus.java             → PENDING, IN_PROGRESS, DONE
│       │   └── User.java                   → User entity
│       ├── repository/
│       │   ├── TaskRepository.java
│       │   └── UserRepository.java
│       ├── service/
│       │   ├── TaskService.java            → Task business logic
│       │   └── AuthService.java            → Auth business logic
│       └── exception/                      → Custom exceptions & handler
├── frontend/
│   └── src/
│       ├── api/taskApi.js                  → API calls with auth headers
│       ├── context/AuthContext.js           → Auth state management
│       ├── components/
│       │   ├── Sidebar.js                  → Navigation sidebar
│       │   ├── ProtectedRoute.js           → Redirects to login if not authenticated
│       │   ├── TaskForm.js, TaskList.js, TaskItem.js
│       └── pages/
│           ├── LoginPage.js
│           ├── RegisterPage.js
│           ├── Dashboard.js                → Analytics with charts
│           └── TasksPage.js                → Task CRUD interface
├── .env.example                            → Environment variables template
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
1. **Register** a new account (minimum 6 character password)
2. **Login** with your credentials
3. **Dashboard** — view your productivity stats and charts
4. **Tasks** — add, update status, and delete tasks
5. **Logout** from the sidebar

### Run Tests
```bash
cd backend
mvn test
```
All 6 tests should pass.

## 🔌 REST API

### Auth Endpoints (no token required)
| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | `{username, email, password}` | Create account, returns JWT |
| POST | `/api/auth/login` | `{username, password}` | Login, returns JWT |

### Task Endpoints (requires `Authorization: Bearer <token>`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks for logged-in user |
| GET | `/api/tasks/{id}` | Get task by ID |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/{id}` | Update a task |
| PATCH | `/api/tasks/{id}/status` | Update task status |
| DELETE | `/api/tasks/{id}` | Delete a task |

### Analytics Endpoint (requires `Authorization: Bearer <token>`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/analytics/summary` | Get task counts and completion rate |

## 🌍 Deployment

See [.env.example](.env.example) for all required environment variables.

| Platform | Service | Config |
|----------|---------|--------|
| **Render** | Backend (Docker) | Root Dir: `backend`, env vars for DB + JWT + CORS |
| **Render** | PostgreSQL | Free managed database |
| **Vercel** | Frontend | Root Dir: `frontend`, env var: `REACT_APP_API_URL` |

## 📜 License

© 2026 Kanvadithya Ganapathi Tigulla. All rights reserved.
