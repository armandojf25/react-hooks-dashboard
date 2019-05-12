import React from 'react';

function Header({ darkMode, onToggleDark }) {
  return (
    <header className="header">
      <h1>📊 Analytics Dashboard</h1>
      <button className="btn-toggle" onClick={onToggleDark}>
        {darkMode ? '☀️ Light' : '🌙 Dark'}
      </button>
    </header>
  );
}

export default Header;
