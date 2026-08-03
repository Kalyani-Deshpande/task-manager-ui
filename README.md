# ✅ Task Manager UI

A modern, responsive **React + TypeScript** frontend for the Task Management API, built with Tailwind CSS.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

## ✨ Features

- **Authentication** — Register and login with JWT token management
- **Task Dashboard** — View all tasks with live stats (Total, Todo, In Progress, Done)
- **Create Tasks** — Add tasks with title, description, priority and due date
- **Status Management** — Move tasks through Todo → InProgress → Done → Cancelled
- **Filter Tasks** — Filter by status using dropdown
- **Delete Tasks** — Remove tasks with confirmation dialog
- **Protected Routes** — Auto-redirect to login if not authenticated
- **Auto Logout** — Redirects to login when JWT token expires
- **Responsive Design** — Works on all screen sizes

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| HTTP Client | Axios |
| Routing | React Router DOM v6 |
| API | Task Management REST API (ASP.NET Core) |

## 📁 Project Structure

```
task-manager-ui/
├── src/
│   ├── components/
│   │   └── TaskCard.tsx        # Task card with status/priority badges
│   ├── pages/
│   │   ├── LoginPage.tsx       # JWT login form
│   │   ├── RegisterPage.tsx    # User registration form
│   │   └── DashboardPage.tsx   # Main task dashboard
│   ├── services/
│   │   └── api.ts              # Axios instance + auth/task API calls
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   └── App.tsx                 # Routes + protected route wrapper
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Task Management API running on `http://localhost:5043`

### Installation

```bash
git clone https://github.com/Kalyani-Deshpande/task-manager-ui.git
cd task-manager-ui
npm install
npm start
```

Visit **http://localhost:3000**

### Backend Setup

Make sure the API is running first:

```bash
git clone https://github.com/Kalyani-Deshpande/task-management-api.git
cd task-management-api
docker compose up -d postgres
dotnet run
```

## 📸 Screenshots

### Login Page
- Clean card layout with gradient background
- Email/password fields with validation
- Link to registration page

### Dashboard
- Stats panel showing task counts by status
- Task cards with colour-coded status and priority badges
- One-click status progression
- Create task form with priority and due date picker
- Filter by status dropdown

## 🔐 Authentication Flow

```
User registers/logs in
      ↓
JWT token stored in localStorage
      ↓
Axios interceptor attaches token to every request
      ↓
On 401 response → token cleared → redirect to /login
```

## 🎨 Task Status Colors

| Status | Color |
|---|---|
| 📋 Todo | Gray |
| ⚡ InProgress | Blue |
| ✅ Done | Green |
| ❌ Cancelled | Red |

## 🔗 Related Repository

Backend API: [task-management-api](https://github.com/Kalyani-Deshpande/task-management-api)

## 📄 Licence

MIT