import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const styles = {
  nav: {
    background: '#fff',
    borderBottom: '1px solid #e5e5e5',
    padding: '0 2rem',
    height: '56px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    fontWeight: 700,
    fontSize: '18px',
    color: '#6366f1',
    letterSpacing: '-0.5px',
  },
  link: {
    fontSize: '14px',
    color: '#666',
    padding: '6px 12px',
    borderRadius: '6px',
    transition: 'background 0.15s',
  },
  activeLink: {
    fontSize: '14px',
    color: '#6366f1',
    padding: '6px 12px',
    borderRadius: '6px',
    background: '#eef2ff',
    fontWeight: 500,
  },
};

export default function Navbar() {
  const loc = useLocation();
  const isHome = loc.pathname === '/';

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>✓ TodoApp</Link>
      <div style={{ display: 'flex', gap: '8px' }}>
        <Link to="/" style={isHome ? styles.activeLink : styles.link}>All Todos</Link>
      </div>
    </nav>
  );
}
