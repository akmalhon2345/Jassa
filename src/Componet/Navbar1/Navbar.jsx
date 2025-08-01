import React, { useState } from 'react';
import './navbar.css';

const Navbar = () => {
  const [sideMenuOpen, setSideMenuOpen] = useState(false);

  const toggleSideMenu = () => {
    setSideMenuOpen(!sideMenuOpen);
  };

  const closeMenu = () => {
    setSideMenuOpen(false);
  };

  return (
    <>
      <header className="header">
        <div className="container">
          <a href="#" className="logo">
            <h1>Jassa<span>.</span></h1>
          </a>

          {/* Desktop navbar */}
          <nav className="desktop-navbar">
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#events">Events</a></li>
              <li><a href="#chefs">Chefs</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#book-a-table" className="btn-book-a-table">Book a Table</a></li>
            </ul>
          </nav>

          {/* Burger button (mobile) */}
          <button
            className="burger-btn"
            aria-label="Toggle menu"
            onClick={toggleSideMenu}
          >
            {sideMenuOpen ? '✖' : '☰'}
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`overlay ${sideMenuOpen ? 'show' : ''}`}
        onClick={closeMenu}
      ></div>

      {/* Side menu (mobile) */}
 {/* Side menu (mobile) */}
<nav className={`side-menu ${sideMenuOpen ? 'open' : ''}`}>
  <div className="mobile-logo">
    <a href="#" className="logo" onClick={closeMenu}>
      <h1>Jassa<span>.</span></h1>
    </a>
  </div>
  <ul>
    <li><a href="#hero" onClick={closeMenu}>Home</a></li>
    <li><a href="#about" onClick={closeMenu}>About</a></li>
    <li><a href="#menu" onClick={closeMenu}>Menu</a></li>
    <li><a href="#events" onClick={closeMenu}>Events</a></li>
    <li><a href="#chefs" onClick={closeMenu}>Chefs</a></li>
    <li><a href="#gallery" onClick={closeMenu}>Gallery</a></li>
    <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
    <li><a href="#book-a-table" className="btn-book-a-table" onClick={closeMenu}>Book a Table</a></li>
  </ul>
</nav>

    </>
  );
};

export default Navbar;
