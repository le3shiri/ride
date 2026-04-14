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

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'News', href: '/#news' },
    { label: 'Reviews', href: '/#reviews' },
    { label: 'Guides', href: '/#guides' },
    { label: 'Comparisons', href: '/#comparisons' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' }
  ];

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'menu-open' : ''}`}>
        <div className="container">
          <div className="nav-traditional">
            {/* Logo Left */}
            <Link href="/" className="nav-logo-link">
              <img 
                src="/iride.ma logo White.svg" 
                alt="iRide.ma Morocco Logo" 
                className="main-logo"
              />
            </Link>

            {/* Nav Menu Right */}
            <div className="nav-right-side">
              <nav className="desktop-nav-traditional">
                {navLinks.map((link) => (
                  <a key={link.label} href={link.href} className="nav-item">
                    <span className="nav-label">{link.label}</span>
                    <span className="nav-indicator"></span>
                  </a>
                ))}
              </nav>

              {/* Mobile Toggle */}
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

      {/* Mobile Menu Drawer */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-content">
          <nav className="mobile-nav-links">
            {navLinks.map((link) => (
              <a 
                key={link.label}
                href={link.href} 
                className="mobile-nav-item"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;
