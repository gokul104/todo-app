# TodoApp — Full Stack Todo Application

A full-stack todo application built with **React** (frontend) and **Node.js + Express** (backend). Data is persisted in a local JSON file.

---

## Project Structure

```
todo-app/
├── backend/
│   ├── index.js              # Express server entry point
│   ├── package.json
│   ├── data/
│   │   └── todos.json        # Auto-created on first run
│   └── routes/
│       ├── todos.js          # All CRUD route handlers
│       └── store.js          # File-based data store helper
│
├── frontend/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── index.js          # React entry point
│       ├── index.css         # Global styles
│       ├── App.js            # Router setup
│       ├── api/
│       │   └── todos.js      # API helper functions (fetch wrappers)
│       ├── components/
│       │   ├── Navbar.js     # Top navigation bar
│       │   ├── TodoCard.js   # Individual todo card
│       │   └── AddTodoForm.js # Expandable create form
│       └── pages/
│           ├── TodoListPage.js   # Page 1 — all todos
│           └── TodoDetailPage.js # Page 2 — single todo detail
│
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js v16+
- npm

### 1. Start the Backend

```bash
cd backend
npm install
npm start          # runs on http://localhost:5000
# or
npm run dev        # with nodemon auto-reload
```

### 2. Start the Frontend

```bash
cd frontend
npm install
npm start          # runs on http://localhost:3000
```

> The frontend proxies API calls to `localhost:5000` via the `"proxy"` field in `package.json`.

---

## Pages

### Page 1 — Todo List (`/`)
The main page listing all todos.

**Features:**
- View all todos as cards
- **Add todo** — expandable inline form with title, description, priority, due date, and tags
- **Toggle complete** — click the circle button on any card to mark it done/undone
- **Delete todo** — red ✕ button on each card (with confirmation)
- **Filter by status** — All / Active / Completed tabs
- **Filter by priority** — All / High / Medium / Low tabs
- **Search** — real-time search across title, description, and tags
- **Clear completed** — bulk delete all completed todos
- **Overdue indicator** — ⚠ shown on cards past their due date

### Page 2 — Todo Detail (`/todo/:id`)
Detailed view for a single todo, accessed by clicking **View** on any card.

Also supports query parameter format: `/todo?id=<uuid>`

**Features:**
- Full display of all todo fields (title, description, priority, due date, tags, timestamps)
- **Edit mode** — inline editing of all fields with Save/Cancel
- **Toggle complete** — mark active/complete without leaving the page
- **Delete** — permanently delete with confirmation, redirects to list
- **Overdue badge** — shown when due date is past and todo is still active
- **Back navigation** — returns to the list page

---

## API Reference

Base URL: `http://localhost:5000/api/todos`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/todos` | Get all todos. Query params: `?status=active\|completed`, `?priority=low\|medium\|high` |
| `GET` | `/api/todos/:id` | Get a single todo by ID |
| `POST` | `/api/todos` | Create a new todo |
| `PUT` | `/api/todos/:id` | Update a todo (all fields) |
| `PATCH` | `/api/todos/:id/toggle` | Toggle the completed status |
| `DELETE` | `/api/todos/:id` | Delete a single todo |
| `DELETE` | `/api/todos` | Delete all completed todos |

### Todo object schema

```json
{
  "id": "uuid-v4",
  "title": "string (required)",
  "description": "string",
  "completed": false,
  "priority": "low | medium | high",
  "dueDate": "ISO date string | null",
  "tags": ["string"],
  "createdAt": "ISO datetime",
  "updatedAt": "ISO datetime"
}
```

### Example — Create a todo

```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Submit assignment",
    "description": "Ziptrrip developer challenge",
    "priority": "high",
    "dueDate": "2024-12-31",
    "tags": ["work", "urgent"]
  }'
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6 |
| Backend | Node.js, Express.js |
| Data storage | JSON file (via `fs` module) |
| ID generation | `uuid` v4 |
| Styling | Inline styles (no extra CSS library) |

---

## Features Checklist

- [x] Multiple page application (not SPA) using React Router
- [x] Page 1: Todo list with all CRUD operations
- [x] Page 2: Single todo detail via `?id=` query parameter
- [x] Full CRUD REST API (Create, Read, Update, Delete)
- [x] Data persisted to `data/todos.json`
- [x] Filter by status (active/completed)
- [x] Filter by priority (high/medium/low)
- [x] Search across title, description, tags
- [x] Due date support with overdue detection
- [x] Priority levels with color coding
- [x] Tags support
- [x] Toggle complete/incomplete
- [x] Clear all completed todos
- [x] Inline editing on detail page
- [x] Documented in `.md` files in the repository
