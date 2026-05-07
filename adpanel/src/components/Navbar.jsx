// AdPanel — Navbar
import React, { useState, useEffect } from 'react';
import { LogoMark, BtnOutline, BtnSolid } from './UI';

const c = {
  ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', green: '#1A6B3A',
};

const navLinks = [
  { label: 'Explorer', href: '/explorer' },
  { label: 'Comment ça marche', href: '/comment-ca-marche' },
  { label: 'Vendeurs', href: '/vendeurs' },
  { label: 'Tarifs', href: '/tarifs' },
];

export default function Navbar({ activePage = '', onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const navigate = (href) => {
    setMenuOpen(false);
    if (onNavigate) onNavigate(href);
  };

  return (
    <nav style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '16px 40px',
      borderBottom: `1px solid ${scrolled ? c.border : 'transparent'}`,
      background: scrolled ? 'rgba(255,255,255,0.96)' : '#fff',
      backdropFilter: scrolled ? 'blur(8px)' : 'none',
      position: 'sticky', top: 0, zIndex: 100,
      transition: 'all .3s',
    }}>
      {/* Logo */}
      <div
        onClick={() => navigate('/')}
        style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
      >
        <LogoMark size={36} />
        <span style={{
          fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: c.ink,
        }}>
          Ad<span style={{ color: '#E8630A' }}>Panel</span>
        </span>
      </div>

      {/* Desktop Links */}
      <ul style={{ display: 'flex', gap: 32, listStyle: 'none', margin: 0 }}>
        {navLinks.map(link => (
          <li key={link.href}>
            <span
              onClick={() => navigate(link.href)}
              style={{
                fontSize: 14, color: activePage === link.href ? c.green : c.muted,
                fontWeight: activePage === link.href ? 600 : 400,
                cursor: 'pointer', transition: 'color .2s',
                borderBottom: activePage === link.href ? `2px solid ${c.green}` : '2px solid transparent',
                paddingBottom: 2,
              }}
              onMouseEnter={e => e.target.style.color = c.green}
              onMouseLeave={e => e.target.style.color = activePage === link.href ? c.green : c.muted}
            >
              {link.label}
            </span>
          </li>
        ))}
      </ul>

      {/* CTAs */}
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <BtnOutline onClick={() => navigate('/login')}>Se connecter</BtnOutline>
        <BtnSolid onClick={() => navigate('/register-vendeur')}>Publier un panneau</BtnSolid>
      </div>
    </nav>
  );
}
