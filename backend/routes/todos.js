const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { readTodos, writeTodos } = require('./store');

const router = express.Router();

// GET /api/todos — get all todos (supports ?status=active|completed&priority=low|medium|high)
router.get('/', (req, res) => {
  try {
    let todos = readTodos();
    const { status, priority } = req.query;

    if (status === 'active') todos = todos.filter(t => !t.completed);
    if (status === 'completed') todos = todos.filter(t => t.completed);
    if (priority) todos = todos.filter(t => t.priority === priority);

    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read todos' });
  }
});

// GET /api/todos/:id — get single todo
router.get('/:id', (req, res) => {
  try {
    const todos = readTodos();
    const todo = todos.find(t => t.id === req.params.id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read todo' });
  }
});

// POST /api/todos — create a new todo
router.post('/', (req, res) => {
  try {
    const { title, description = '', priority = 'medium', dueDate = null, tags = [] } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required' });
    }

    const newTodo = {
      id: uuidv4(),
      title: title.trim(),
      description: description.trim(),
      completed: false,
      priority,           // 'low' | 'medium' | 'high'
      dueDate,            // ISO date string or null
      tags,               // string[]
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const todos = readTodos();
    todos.push(newTodo);
    writeTodos(todos);

    res.status(201).json(newTodo);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
});

// PUT /api/todos/:id — fully update a todo
router.put('/:id', (req, res) => {
  try {
    const todos = readTodos();
    const idx = todos.findIndex(t => t.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Todo not found' });

    const { title, description, completed, priority, dueDate, tags } = req.body;

    if (title !== undefined && title.trim() === '') {
      return res.status(400).json({ error: 'Title cannot be empty' });
    }

    todos[idx] = {
      ...todos[idx],
      ...(title !== undefined && { title: title.trim() }),
      ...(description !== undefined && { description }),
      ...(completed !== undefined && { completed }),
      ...(priority !== undefined && { priority }),
      ...(dueDate !== undefined && { dueDate }),
      ...(tags !== undefined && { tags }),
      updatedAt: new Date().toISOString(),
    };

    writeTodos(todos);
    res.json(todos[idx]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
});

// PATCH /api/todos/:id/toggle — toggle completed status
router.patch('/:id/toggle', (req, res) => {
  try {
    const todos = readTodos();
    const idx = todos.findIndex(t => t.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Todo not found' });

    todos[idx].completed = !todos[idx].completed;
    todos[idx].updatedAt = new Date().toISOString();

    writeTodos(todos);
    res.json(todos[idx]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to toggle todo' });
  }
});

// DELETE /api/todos/:id — delete a todo
router.delete('/:id', (req, res) => {
  try {
    const todos = readTodos();
    const idx = todos.findIndex(t => t.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Todo not found' });

    todos.splice(idx, 1);
    writeTodos(todos);

    res.json({ message: 'Todo deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
});

// DELETE /api/todos — delete all completed todos
router.delete('/', (req, res) => {
  try {
    const todos = readTodos();
    const remaining = todos.filter(t => !t.completed);
    writeTodos(remaining);
    res.json({ message: `Deleted ${todos.length - remaining.length} completed todos` });
  } catch (err) {
    res.status(500).json({ error: 'Failed to clear todos' });
  }
});

module.exports = router;
