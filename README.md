# Task Management System

A full-stack task management application — Spring Boot REST API backend with a React frontend, backed by PostgreSQL.

## Features
- Add a task (title, description, due date, status)
- View all tasks in a table
- Update task status (Pending → In Progress → Done)
- Delete a task
- Full REST API tested with JUnit + Mockito

## Tech Stack
**Backend:** Java, Spring Boot, Spring Data JPA, PostgreSQL, JUnit & Mockito
**Frontend:** React, HTML, CSS

## Project Structure
```
task-management-system/
├── backend/                          → Spring Boot REST API
│   ├── src/main/java/com/taskmanager/
│   │   ├── model/          → Task entity, TaskStatus enum
│   │   ├── repository/     → TaskRepository (Spring Data JPA)
│   │   ├── service/        → TaskService (business logic)
│   │   ├── controller/     → TaskController (REST endpoints)
│   │   └── exception/      → Custom exceptions + global handler
│   └── src/test/java/com/taskmanager/service/
│       └── TaskServiceTest.java   → JUnit + Mockito tests
└── frontend/                        → React UI
    └── src/
        ├── api/taskApi.js          → calls to backend
        ├── components/             → TaskForm, TaskList, TaskItem
        └── App.js                  → main page
```

## Prerequisites
- Java 17+
- Maven
- Node.js + npm
- PostgreSQL (running locally)

## 1. Set up the database
```sql
CREATE DATABASE taskdb;
```
Update `backend/src/main/resources/application.properties` with your PostgreSQL username/password.

You don't need to create the `tasks` table manually — Hibernate auto-creates it on first run (`spring.jpa.hibernate.ddl-auto=update`).

## 2. Run the backend
```bash
cd backend
mvn spring-boot:run
```
Wait for `Tomcat started on port(s): 8080`. Test at `http://localhost:8080/api/tasks` — you should see `[]`.

Run tests:
```bash
mvn test
```

## 3. Run the frontend
In a new terminal:
```bash
cd frontend
npm install
npm start
```
Opens `http://localhost:3000` automatically.

## 4. Use the app
1. Fill the "Add New Task" form and click **Add Task**.
2. Task appears in the table below.
3. Change the dropdown to update status.
4. Click **Delete** to remove a task.

## REST API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/{id} | Get task by ID |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/{id} | Update a task |
| PATCH | /api/tasks/{id}/status | Update task status |
| DELETE | /api/tasks/{id} | Delete a task |
