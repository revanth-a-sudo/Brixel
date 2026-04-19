/**
 * Navbar Component
 * Displays the top navigation bar with logo, menu links, search, and CTA button
 * Includes mobile-responsive hamburger menu
 */

import React, { useState } from 'react';

/**
 * Navigation Menu Items
 * @type {Array<string>}
 */
const NAV_ITEMS = ['Home', 'About us', 'Services', 'Projects', 'Blog', 'Contact us'];

/**
 * Navbar - Navigation component with responsive menu
 * @returns {JSX.Element} Navigation bar with logo, menu items, search, and CTA button
 */
export default function Navbar() {
  // State to manage mobile menu open/close
  const [menuOpen, setMenuOpen] = useState(false);

  /**
   * Toggle mobile menu visibility
   */
  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="brixel-navbar navbar navbar-expand-lg">
      <div className="container">
        {/* Brand */}
        <a className="navbar-brand d-flex align-items-center gap-2" href="/">
          <div className="brixel-logo-icon">
            <div className="logo-row">
              <span className="brick orange"></span>
              <span className="brick teal"></span>
              <span className="brick dark"></span>
            </div>
            <div className="logo-row shifted">
              <span className="brick teal"></span>
              <span className="brick orange"></span>
              <span className="brick teal"></span>
            </div>
            <div className="logo-row">
              <span className="brick orange"></span>
              <span className="brick teal"></span>
              <span className="brick orange"></span>
            </div>
          </div>
          <span className="logo-text">BRIXEL</span>
        </a>

        {/* Mobile toggle button - Shows hamburger icon on small screens */}
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'} fs-4`}></i>
        </button>

        {/* Navigation menu - Collapses on mobile devices */}
        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
          {/* Navigation links */}
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            {NAV_ITEMS.map((link) => (
              <li className="nav-item" key={link}>
                <a
                  className={`nav-link ${link === 'Home' ? 'active' : ''}`}
                  href={`#${link.toLowerCase().replace(' ', '-')}`}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* Right side actions - Search and CTA button */}
          <div className="d-flex align-items-center gap-3">
            {/* Search button */}
            <button 
              className="btn btn-link p-0 border-0" 
              aria-label="Search"
            >
              <i className="bi bi-search fs-5 text-dark"></i>
            </button>

            {/* Call-to-action button */}
            <a href="#contact-us" className="btn btn-quote">
              Get a Quote
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
