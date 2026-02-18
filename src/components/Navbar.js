import React from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo-section">
        <div className="placeholder-logo">NMJ</div>
        <div className="brand-info">
          <h1>NEW MADINA <span>JEWELLERS</span></h1>
          <p>Excellence in Gold & Silver</p>
        </div>
      </div>
      <div className="nav-contact">
        <span>🌙 Zakat Season 2026</span>
      </div>
    </nav>
  );
};
export default Navbar;