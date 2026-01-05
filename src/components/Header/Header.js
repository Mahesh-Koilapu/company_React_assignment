import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  return (
    <header className="header" role="banner">
      <div className="header__container container">
        {/* Logo */}
        <Link to="/" className="header__logo" aria-label="Lumina Store Home">
          <span className="header__logo-icon" aria-hidden="true"></span>
          <span className="header__logo-text">Lumina Store</span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="header__mobile-toggle"
          onClick={toggleMobileMenu}
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          <span
            className={`hamburger ${
              isMobileMenuOpen ? "hamburger--active" : ""
            }`}
          >
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        {/* Navigation */}
        <nav
          className={`header__nav ${
            isMobileMenuOpen ? "header__nav--open" : ""
          }`}
          role="navigation"
          aria-label="Main navigation"
        >
          <ul className="header__nav-list">
            <li className="header__nav-item">
              <Link to="/shop" className="header__nav-link">
                Shop
              </Link>
            </li>
            <li className="header__nav-item">
              <Link to="/account" className="header__nav-link">
                Account
              </Link>
            </li>
            <li className="header__nav-item">
              <Link to="/contact" className="header__nav-link">
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>

        {/* Actions */}
        <div className="header__actions">
          {/* Search */}
          <div
            className={`header__search ${
              isSearchOpen ? "header__search--open" : ""
            }`}
          >
            <button
              className="header__action-btn header__search-toggle"
              onClick={toggleSearch}
              aria-label="Toggle search"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="M21 21l-4.35-4.35"></path>
              </svg>
            </button>
            <div className="header__search-input-wrapper">
              <input
                type="search"
                className="header__search-input"
                placeholder="Search products..."
                aria-label="Search products"
              />
            </div>
          </div>

          {/* Cart */}
          <button
            className="header__action-btn header__cart-btn"
            aria-label="Shopping cart"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <span className="header__cart-count" aria-label="0 items in cart">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
