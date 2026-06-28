import React from 'react';
import { useNavigate } from 'react-router-dom';

const PRIORITY_COLOR = {
  high:   { bg: '#fef2f2', text: '#dc2626', border: '#fecaca' },
  medium: { bg: '#fffbeb', text: '#d97706', border: '#fde68a' },
  low:    { bg: '#f0fdf4', text: '#16a34a', border: '#bbf7d0' },
};

export default function TodoCard({ todo, onToggle, onDelete }) {
  const navigate = useNavigate();
  const p = PRIORITY_COLOR[todo.priority] || PRIORITY_COLOR.medium;

  const isOverdue = todo.dueDate && !todo.completed && new Date(todo.dueDate) < new Date();

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e5e5e5',
      borderRadius: '10px',
      padding: '16px',
      display: 'flex',
      gap: '12px',
      alignItems: 'flex-start',
      opacity: todo.completed ? 0.6 : 1,
      transition: 'box-shadow 0.15s',
    }}
    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)'}
    onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        style={{
          width: '20px', height: '20px', borderRadius: '50%',
          border: `2px solid ${todo.completed ? '#6366f1' : '#d1d5db'}`,
          background: todo.completed ? '#6366f1' : 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, marginTop: '2px',
          color: '#fff', fontSize: '11px',
        }}
        title={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {todo.completed && '✓'}
      </button>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{
            fontWeight: 500, fontSize: '15px',
            textDecoration: todo.completed ? 'line-through' : 'none',
            color: todo.completed ? '#9ca3af' : '#111',
          }}>
            {todo.title}
          </span>
          <span style={{
            fontSize: '11px', fontWeight: 500, padding: '2px 8px',
            borderRadius: '999px', background: p.bg, color: p.text, border: `1px solid ${p.border}`,
          }}>
            {todo.priority}
          </span>
        </div>

        {todo.description && (
          <p style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {todo.description}
          </p>
        )}

        <div style={{ display: 'flex', gap: '12px', marginTop: '8px', flexWrap: 'wrap' }}>
          {todo.dueDate && (
            <span style={{ fontSize: '12px', color: isOverdue ? '#dc2626' : '#9ca3af' }}>
              {isOverdue ? '⚠ ' : '📅 '}
              Due {new Date(todo.dueDate).toLocaleDateString()}
            </span>
          )}
          {todo.tags?.map(tag => (
            <span key={tag} style={{
              fontSize: '11px', padding: '1px 7px', borderRadius: '999px',
              background: '#f3f4f6', color: '#374151',
            }}>#{tag}</span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
        <button
          onClick={() => navigate(`/todo/${todo.id}`)}
          title="View details"
          style={{ padding: '6px 10px', borderRadius: '6px', fontSize: '12px',
            background: '#f3f4f6', color: '#374151' }}
        >
          View
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          title="Delete"
          style={{ padding: '6px 10px', borderRadius: '6px', fontSize: '12px',
            background: '#fef2f2', color: '#dc2626' }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
