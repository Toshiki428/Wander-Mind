import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="App-header">
      <Link to="/" className="Header-title-link">
        <h1 className="Header-title">Wander-Mind</h1>
      </Link>
      {/* 将来的にログインボタンなどをここに追加 */}
    </header>
  );
}

export default Header;
