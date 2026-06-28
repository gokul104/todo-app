# Backend — Express.js API

## Setup

```bash
npm install
npm start        # production
npm run dev      # development with nodemon
```

Server runs on **http://localhost:5000**

## Data storage

Todos are stored in `data/todos.json`. The file and directory are created automatically on first run. You can delete this file to reset all todos.

## Environment variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `5000` | Port the server listens on |

## Error handling

All endpoints return JSON. Errors follow this shape:
```json
{ "error": "Human readable error message" }
```

HTTP status codes used: `200`, `201`, `400` (validation), `404` (not found), `500` (server error).
