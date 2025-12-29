import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header 
      className="fixed-header"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: isScrolled ? 'rgba(10, 14, 39, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        borderBottom: isScrolled ? '2px solid var(--neon-cyan)' : 'none',
        transition: 'all 0.3s ease',
        boxShadow: isScrolled ? '0 5px 20px rgba(0, 245, 255, 0.2)' : 'none'
      }}
    >
      <nav className="container" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '20px 40px',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <a 
          href="#" 
          className="logo-link"
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '1.5rem',
            fontWeight: 900,
            color: 'var(--neon-pink)',
            textDecoration: 'none',
            letterSpacing: '0.1em',
            textShadow: 'var(--glow-pink)'
          }}
        >
          {'<PS />'}\n        </a>

        {/* Desktop Navigation */}
        <div className="desktop-nav" style={{ 
          display: 'flex', 
          gap: '32px',
          alignItems: 'center'
        }}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: 'var(--neon-cyan)',
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                transition: 'all 0.3s ease',
                padding: '8px 16px',
                border: '1px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--neon-pink)';
                e.currentTarget.style.textShadow = 'var(--glow-pink)';
                e.currentTarget.style.borderColor = 'var(--neon-pink)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--neon-cyan)';
                e.currentTarget.style.textShadow = 'none';
                e.currentTarget.style.borderColor = 'transparent';
              }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            display: 'none',
            background: 'transparent',
            border: '2px solid var(--neon-cyan)',
            color: 'var(--neon-cyan)',
            cursor: 'pointer',
            padding: '8px',
            clipPath: 'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)'
          }}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div 
          className="mobile-nav"
          style={{
            background: 'rgba(10, 14, 39, 0.98)',
            backdropFilter: 'blur(10px)',
            borderTop: '2px solid var(--neon-cyan)',
            padding: '20px 40px'
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                display: 'block',
                fontFamily: 'Orbitron, sans-serif',
                fontSize: '1rem',
                fontWeight: 600,
                color: 'var(--neon-cyan)',
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                padding: '16px 0',
                textAlign: 'center',
                borderBottom: '1px solid rgba(0, 245, 255, 0.2)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--neon-pink)';
                e.currentTarget.style.textShadow = 'var(--glow-pink)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--neon-cyan)';
                e.currentTarget.style.textShadow = 'none';
              }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
