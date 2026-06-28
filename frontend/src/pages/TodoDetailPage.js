import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { fetchTodoById, updateTodo, toggleTodo, deleteTodo } from '../api/todos';

const PRIORITY_COLOR = {
  high:   { bg: '#fef2f2', text: '#dc2626', border: '#fecaca' },
  medium: { bg: '#fffbeb', text: '#d97706', border: '#fde68a' },
  low:    { bg: '#f0fdf4', text: '#16a34a', border: '#bbf7d0' },
};

const inp = {
  width: '100%', padding: '9px 12px', borderRadius: '8px',
  border: '1px solid #e5e5e5', fontSize: '14px', outline: 'none', background: '#fafaf9',
};

export default function TodoDetailPage() {
  // Supports both /todo/:id and /todo?id=xxx (query param as required by assignment)
  const { id: paramId } = useParams();
  const [searchParams] = useSearchParams();
  const id = paramId || searchParams.get('id');

  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) { setError('No todo ID provided'); setLoading(false); return; }
    fetchTodoById(id)
      .then(data => {
        setTodo(data);
        setForm({
          title: data.title,
          description: data.description || '',
          priority: data.priority,
          dueDate: data.dueDate ? data.dueDate.split('T')[0] : '',
          tags: (data.tags || []).join(', '),
        });
      })
      .catch(() => setError('Todo not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSave() {
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      const updated = await updateTodo(id, {
        title: form.title,
        description: form.description,
        priority: form.priority,
        dueDate: form.dueDate || null,
        tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      });
      setTodo(updated);
      setEditing(false);
    } catch {
      alert('Failed to save changes.');
    } finally {
      setSaving(false);
    }
  }

  async function handleToggle() {
    const updated = await toggleTodo(id);
    setTodo(updated);
  }

  async function handleDelete() {
    if (!window.confirm('Delete this todo permanently?')) return;
    await deleteTodo(id);
    navigate('/');
  }

  if (loading) return <Center>Loading...</Center>;
  if (error) return <Center style={{ color: '#dc2626' }}>{error}</Center>;
  if (!todo) return null;

  const p = PRIORITY_COLOR[todo.priority] || PRIORITY_COLOR.medium;
  const isOverdue = todo.dueDate && !todo.completed && new Date(todo.dueDate) < new Date();

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '32px 16px' }}>
      {/* Back */}
      <button onClick={() => navigate('/')} style={{
        fontSize: '14px', color: '#6b7280', marginBottom: '24px',
        display: 'flex', alignItems: 'center', gap: '6px', background: 'none',
        border: 'none', cursor: 'pointer', padding: 0,
      }}>
        ← Back to all todos
      </button>

      <div style={{ background: '#fff', borderRadius: '12px', border: '1px solid #e5e5e5', padding: '24px' }}>

        {/* Status badge */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <span style={{
            fontSize: '12px', fontWeight: 500, padding: '3px 10px', borderRadius: '999px',
            background: todo.completed ? '#f0fdf4' : '#eff6ff',
            color: todo.completed ? '#16a34a' : '#2563eb',
          }}>
            {todo.completed ? '✓ Completed' : '○ Active'}
          </span>
          <span style={{
            fontSize: '12px', fontWeight: 500, padding: '3px 10px', borderRadius: '999px',
            background: p.bg, color: p.text, border: `1px solid ${p.border}`,
          }}>
            {todo.priority} priority
          </span>
          {isOverdue && (
            <span style={{ fontSize: '12px', fontWeight: 500, padding: '3px 10px',
              borderRadius: '999px', background: '#fef2f2', color: '#dc2626' }}>
              ⚠ Overdue
            </span>
          )}
        </div>

        {editing ? (
          /* Edit form */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <input style={{ ...inp, fontSize: '18px', fontWeight: 600 }}
              value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
            <textarea style={{ ...inp, minHeight: '80px', resize: 'vertical' }}
              placeholder="Description"
              value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '4px' }}>Priority</label>
                <select style={inp} value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '4px' }}>Due date</label>
                <input type="date" style={inp} value={form.dueDate}
                  onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} />
              </div>
            </div>
            <input style={inp} placeholder="Tags (comma separated)"
              value={form.tags} onChange={e => setForm(f => ({ ...f, tags: e.target.value }))} />
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setEditing(false)}
                style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px',
                  background: '#f3f4f6', color: '#374151', border: 'none', cursor: 'pointer' }}>
                Cancel
              </button>
              <button onClick={handleSave} disabled={saving}
                style={{ padding: '8px 20px', borderRadius: '8px', fontSize: '14px',
                  background: '#6366f1', color: '#fff', fontWeight: 500,
                  border: 'none', cursor: 'pointer', opacity: saving ? 0.7 : 1 }}>
                {saving ? 'Saving...' : 'Save changes'}
              </button>
            </div>
          </div>
        ) : (
          /* View mode */
          <>
            <h1 style={{
              fontSize: '22px', fontWeight: 700, marginBottom: '10px',
              textDecoration: todo.completed ? 'line-through' : 'none',
              color: todo.completed ? '#9ca3af' : '#111',
            }}>
              {todo.title}
            </h1>

            {todo.description && (
              <p style={{ fontSize: '15px', color: '#4b5563', lineHeight: 1.6, marginBottom: '16px' }}>
                {todo.description}
              </p>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px',
              borderTop: '1px solid #f3f4f6', paddingTop: '16px' }}>
              <Row label="ID"><code style={{ fontSize: '12px', color: '#9ca3af' }}>{todo.id}</code></Row>
              {todo.dueDate && (
                <Row label="Due date">
                  <span style={{ color: isOverdue ? '#dc2626' : '#374151' }}>
                    {new Date(todo.dueDate).toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
                  </span>
                </Row>
              )}
              {todo.tags?.length > 0 && (
                <Row label="Tags">
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {todo.tags.map(t => (
                      <span key={t} style={{ fontSize: '12px', padding: '2px 8px',
                        borderRadius: '999px', background: '#f3f4f6', color: '#374151' }}>
                        #{t}
                      </span>
                    ))}
                  </div>
                </Row>
              )}
              <Row label="Created">{new Date(todo.createdAt).toLocaleString()}</Row>
              <Row label="Updated">{new Date(todo.updatedAt).toLocaleString()}</Row>
            </div>
          </>
        )}

        {/* Action buttons */}
        {!editing && (
          <div style={{ display: 'flex', gap: '8px', marginTop: '20px', paddingTop: '20px',
            borderTop: '1px solid #f3f4f6', flexWrap: 'wrap' }}>
            <button onClick={handleToggle}
              style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px',
                background: todo.completed ? '#eff6ff' : '#f0fdf4',
                color: todo.completed ? '#2563eb' : '#16a34a',
                border: 'none', cursor: 'pointer', fontWeight: 500 }}>
              {todo.completed ? 'Mark as active' : 'Mark as complete'}
            </button>
            <button onClick={() => setEditing(true)}
              style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px',
                background: '#f3f4f6', color: '#374151', border: 'none', cursor: 'pointer' }}>
              Edit
            </button>
            <button onClick={handleDelete}
              style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px',
                background: '#fef2f2', color: '#dc2626', border: 'none', cursor: 'pointer',
                marginLeft: 'auto' }}>
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Center({ children, style }) {
  return (
    <div style={{ textAlign: 'center', padding: '60px 16px', color: '#9ca3af', fontSize: '15px', ...style }}>
      {children}
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', fontSize: '14px' }}>
      <span style={{ color: '#9ca3af', minWidth: '90px', flexShrink: 0 }}>{label}</span>
      <span style={{ color: '#374151' }}>{children}</span>
    </div>
  );
}
