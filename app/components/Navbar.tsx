'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Products', href: '#products' },
    { label: 'Our Story', href: '#story' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Where to Buy', href: '#buy' },
  ];

  return (
    <header
      id="navbar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 1.5rem',
        height: '68px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background 0.3s, box-shadow 0.3s',
        background: scrolled
          ? 'rgba(13,14,16,0.95)'
          : 'linear-gradient(to bottom, rgba(13,14,16,0.85), transparent)',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 1px 0 rgba(255,255,255,0.06)' : 'none',
      }}
    >
      {/* Logo */}
      <a
        href="#"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          textDecoration: 'none',
        }}
      >
        <span
          style={{
            background: 'var(--purple)',
            color: '#fff',
            fontWeight: 900,
            fontFamily: 'Roboto, sans-serif',
            fontSize: '1rem',
            letterSpacing: '0.1em',
            padding: '0.35rem 0.8rem',
            borderRadius: '4px',
            lineHeight: 1,
          }}
        >
          J-MOUNT™
        </span>
      </a>

      {/* Desktop Nav */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2rem',
        }}
        className="desktop-nav"
      >
        {navLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            style={{
              color: 'var(--muted)',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: 600,
              letterSpacing: '0.03em',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--yellow)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
          >
            {l.label}
          </a>
        ))}
        <a
          href="https://j-mount.shop/collections/all"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{ fontSize: '0.8rem', padding: '0.6rem 1.25rem' }}
        >
          Shop Now →
        </a>
      </nav>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          color: '#fff',
          cursor: 'pointer',
          padding: '0.5rem',
        }}
        className="mobile-menu-btn"
        aria-label="Toggle menu"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          {menuOpen ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            <>
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </>
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            top: '68px',
            left: 0,
            right: 0,
            background: 'rgba(13,14,16,0.98)',
            backdropFilter: 'blur(16px)',
            padding: '2rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            borderTop: '1px solid var(--border)',
          }}
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: 'var(--text)',
                textDecoration: 'none',
                fontSize: '1.1rem',
                fontWeight: 700,
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://j-mount.shop/collections/all"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ textAlign: 'center' }}
          >
            Shop Now →
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </header>
  );
}
