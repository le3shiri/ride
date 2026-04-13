"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const leftNav = [
    { label: 'Home', active: true },
    { label: 'News' },
    { label: 'Reviews' }
  ];

  const rightNav = [
    { label: 'Guides' },
    { label: 'Comparisons' },
    { label: 'Motorcycles' }
  ];

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'menu-open' : ''}`}>
        <div className="container">
          <div className="nav-grid">
            {/* Left Nav */}
            <nav className="nav-group left desktop-nav">
              {leftNav.map((item) => (
                <Link key={item.label} href="#" className={`nav-item ${item.active ? 'active' : ''}`}>
                  <span className="nav-label">{item.label}</span>
                  <span className="nav-indicator"></span>
                </Link>
              ))}
            </nav>

            {/* Centered Logo */}
            <Link href="/" className="logo-center">
              <img 
                src="/iride.ma logo White.svg" 
                alt="iRide.ma Morocco Logo" 
                className="main-logo"
              />
            </Link>

            {/* Right Nav */}
            <nav className="nav-group right desktop-nav">
              {rightNav.map((item) => (
                <Link key={item.label} href="#" className="nav-item">
                  <span className="nav-label">{item.label}</span>
                  <span className="nav-indicator"></span>
                </Link>
              ))}
            </nav>

            {/* Mobile Actions */}
            <div className="mobile-actions">
              <button 
                className="mobile-toggle" 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer (same as before but functional) */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          <nav className="mobile-nav-links">
            {[...leftNav, ...rightNav].map((item) => (
              <Link 
                key={item.label} 
                href="#" 
                className="mobile-nav-item"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;
