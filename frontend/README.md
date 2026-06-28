# Frontend — React Application

## Setup

```bash
npm install
npm start    # runs on http://localhost:3000
```

## Proxy

API calls are proxied to `http://localhost:5000` via the `"proxy"` field in `package.json`. No CORS issues in development.

## Pages

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `TodoListPage` | All todos, filters, search, add form |
| `/todo/:id` | `TodoDetailPage` | Single todo detail + edit |
| `/todo?id=<uuid>` | `TodoDetailPage` | Same page via query param (as per assignment spec) |

## Key components

| Component | Purpose |
|-----------|---------|
| `Navbar` | Top navigation |
| `TodoCard` | Renders one todo in the list |
| `AddTodoForm` | Expandable inline form to create todos |
| `TodoListPage` | Full list with filters, search, bulk actions |
| `TodoDetailPage` | Full detail view with inline edit mode |

## API layer

All HTTP calls are centralized in `src/api/todos.js`. Each function maps to one API endpoint and throws on non-OK responses.
