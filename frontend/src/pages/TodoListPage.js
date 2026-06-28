import React, { useState, useEffect, useCallback } from 'react';
import TodoCard from '../components/TodoCard';
import AddTodoForm from '../components/AddTodoForm';
import { fetchTodos, createTodo, toggleTodo, deleteTodo, clearCompleted } from '../api/todos';

const FILTERS = ['all', 'active', 'completed'];
const PRIORITIES = ['all', 'high', 'medium', 'low'];

export default function TodoListPage() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [search, setSearch] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (statusFilter !== 'all') params.status = statusFilter;
      if (priorityFilter !== 'all') params.priority = priorityFilter;
      const data = await fetchTodos(params);
      setTodos(data);
    } catch {
      setError('Cannot connect to backend. Make sure the server is running on port 5000.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, priorityFilter]);

  useEffect(() => { load(); }, [load]);

  async function handleAdd(data) {
    await createTodo(data);
    load();
  }

  async function handleToggle(id) {
    await toggleTodo(id);
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this todo?')) return;
    await deleteTodo(id);
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  async function handleClearCompleted() {
    if (!window.confirm('Delete all completed todos?')) return;
    await clearCompleted();
    load();
  }

  const visible = todos.filter(t =>
    search === '' ||
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.description?.toLowerCase().includes(search.toLowerCase()) ||
    t.tags?.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
  );

  const completedCount = todos.filter(t => t.completed).length;
  const activeCount = todos.filter(t => !t.completed).length;

  const pill = (label, active, onClick) => (
    <button key={label} onClick={onClick} style={{
      padding: '5px 14px', borderRadius: '999px', fontSize: '13px', fontWeight: 500,
      background: active ? '#6366f1' : '#f3f4f6',
      color: active ? '#fff' : '#374151',
      border: 'none', cursor: 'pointer',
    }}>{label}</button>
  );

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '32px 16px' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '4px' }}>My Todos</h1>
        <p style={{ fontSize: '14px', color: '#9ca3af' }}>
          {activeCount} remaining · {completedCount} completed
        </p>
      </div>

      {/* Search */}
      <input
        style={{
          width: '100%', padding: '10px 14px', borderRadius: '10px',
          border: '1px solid #e5e5e5', fontSize: '14px', background: '#fff',
          marginBottom: '16px', outline: 'none',
        }}
        placeholder="Search todos by title, description or tag..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {/* Filters */}
      <div style={{ display: 'flex', gap: '24px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          {FILTERS.map(f => pill(f, statusFilter === f, () => setStatusFilter(f)))}
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          {PRIORITIES.map(p => pill(p === 'all' ? 'any priority' : p, priorityFilter === p, () => setPriorityFilter(p)))}
        </div>
      </div>

      {/* Add form */}
      <div style={{ marginBottom: '20px' }}>
        <AddTodoForm onAdd={handleAdd} />
      </div>

      {/* Todo list */}
      {loading ? (
        <p style={{ color: '#9ca3af', textAlign: 'center', padding: '40px 0' }}>Loading...</p>
      ) : error ? (
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px',
          padding: '16px', color: '#dc2626', fontSize: '14px' }}>
          {error}
        </div>
      ) : visible.length === 0 ? (
        <p style={{ color: '#9ca3af', textAlign: 'center', padding: '40px 0', fontSize: '14px' }}>
          {search ? 'No todos match your search.' : 'No todos yet. Add one above!'}
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {visible.map(todo => (
            <TodoCard key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {/* Clear completed */}
      {completedCount > 0 && (
        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <button onClick={handleClearCompleted}
            style={{ fontSize: '13px', color: '#9ca3af', padding: '6px 12px',
              borderRadius: '6px', background: 'transparent',
              border: '1px solid #e5e5e5', cursor: 'pointer' }}>
            Clear {completedCount} completed
          </button>
        </div>
      )}
    </div>
  );
}
