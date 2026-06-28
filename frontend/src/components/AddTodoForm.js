import React, { useState } from 'react';

const inp = {
  width: '100%', padding: '9px 12px', borderRadius: '8px',
  border: '1px solid #e5e5e5', fontSize: '14px', outline: 'none',
  background: '#fafaf9',
};

export default function AddTodoForm({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', priority: 'medium', dueDate: '', tags: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) { setError('Title is required'); return; }
    setLoading(true);
    setError('');
    try {
      await onAdd({
        title: form.title,
        description: form.description,
        priority: form.priority,
        dueDate: form.dueDate || null,
        tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      });
      setForm({ title: '', description: '', priority: 'medium', dueDate: '', tags: '' });
      setOpen(false);
    } catch {
      setError('Failed to add todo. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{
          width: '100%', padding: '12px', borderRadius: '10px',
          border: '2px dashed #d1d5db', fontSize: '14px', color: '#9ca3af',
          background: 'transparent', transition: 'all 0.15s',
        }}
        onMouseEnter={e => { e.target.style.borderColor = '#6366f1'; e.target.style.color = '#6366f1'; }}
        onMouseLeave={e => { e.target.style.borderColor = '#d1d5db'; e.target.style.color = '#9ca3af'; }}
      >
        + Add new todo
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{
      background: '#fff', border: '1px solid #e5e5e5',
      borderRadius: '10px', padding: '16px',
      display: 'flex', flexDirection: 'column', gap: '12px',
    }}>
      <input
        style={{ ...inp, fontSize: '15px', fontWeight: 500 }}
        placeholder="What needs to be done? *"
        value={form.title}
        onChange={e => set('title', e.target.value)}
        autoFocus
      />
      <textarea
        style={{ ...inp, resize: 'vertical', minHeight: '60px' }}
        placeholder="Description (optional)"
        value={form.description}
        onChange={e => set('description', e.target.value)}
      />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <div>
          <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '4px' }}>Priority</label>
          <select style={inp} value={form.priority} onChange={e => set('priority', e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div>
          <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '4px' }}>Due date</label>
          <input type="date" style={inp} value={form.dueDate} onChange={e => set('dueDate', e.target.value)} />
        </div>
      </div>
      <input
        style={inp}
        placeholder="Tags (comma separated, e.g. work, urgent)"
        value={form.tags}
        onChange={e => set('tags', e.target.value)}
      />

      {error && <p style={{ fontSize: '13px', color: '#dc2626' }}>{error}</p>}

      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
        <button type="button" onClick={() => setOpen(false)}
          style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '14px',
            background: '#f3f4f6', color: '#374151' }}>
          Cancel
        </button>
        <button type="submit" disabled={loading}
          style={{ padding: '8px 20px', borderRadius: '8px', fontSize: '14px',
            background: '#6366f1', color: '#fff', fontWeight: 500,
            opacity: loading ? 0.7 : 1 }}>
          {loading ? 'Adding...' : 'Add todo'}
        </button>
      </div>
    </form>
  );
}
