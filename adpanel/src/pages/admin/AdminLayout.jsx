// AdPanel — Admin Layout (Sidebar + Shell)
import React, { useState } from 'react';

const c = {
  green: '#1A6B3A', greenPale: '#E8F5EE', greenLight: '#2A8F4F',
  orange: '#E8630A', orangePale: '#FFF3E8',
  ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
  dark: '#0A1208', darkSide: '#0D1710', darkCard: '#111D14',
  sideText: 'rgba(255,255,255,0.65)',
  sideTextActive: '#fff',
};

const navGroups = [
  {
    label: 'Vue globale',
    items: [
      { key: 'dashboard', icon: '📊', label: 'Tableau de bord' },
      { key: 'analytics', icon: '📈', label: 'Analytiques' },
    ],
  },
  {
    label: 'Gestion',
    items: [
      { key: 'users', icon: '👥', label: 'Utilisateurs', badge: 3 },
      { key: 'panels', icon: '📍', label: 'Panneaux', badge: 5 },
      { key: 'reviews', icon: '⭐', label: 'Avis & commentaires', badge: 2 },
      { key: 'content', icon: '📄', label: 'Contenus statiques' },
    ],
  },
  {
    label: 'Finance',
    items: [
      { key: 'finance', icon: '💰', label: 'Paramètres financiers' },
      { key: 'promos', icon: '🎟️', label: 'Codes promo' },
      { key: 'gateways', icon: '💳', label: 'Passerelles de paiement' },
    ],
  },
  {
    label: 'Support',
    items: [
      { key: 'disputes', icon: '⚖️', label: 'Litiges', badge: 4 },
      { key: 'logs', icon: '🗂️', label: 'Journal d\'activité' },
    ],
  },
];

export default function AdminLayout({ children, activePage, onNavigate, onSectionChange }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif", background: c.offwhite }}>
      {/* Sidebar */}
      <aside style={{
        width: collapsed ? 64 : 240, flexShrink: 0,
        background: c.darkSide, display: 'flex', flexDirection: 'column',
        transition: 'width .25s', overflow: 'hidden', position: 'sticky', top: 0, height: '100vh',
      }}>
        {/* Logo */}
        <div style={{
          padding: collapsed ? '20px 0' : '20px 20px', height: 64,
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
        }}>
          {!collapsed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 30, height: 30, background: c.green, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <rect x="2" y="3" width="20" height="13" rx="2" />
                  <rect x="10" y="16" width="4" height="5" />
                  <rect x="6" y="21" width="12" height="2" rx="1" />
                </svg>
              </div>
              <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 800, color: '#fff' }}>
                Ad<span style={{ color: c.orange }}>Panel</span>
                <span style={{ fontSize: 10, background: 'rgba(26,107,58,0.3)', color: '#6EE09A', padding: '1px 6px', borderRadius: 4, marginLeft: 6 }}>ADMIN</span>
              </span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: 16, padding: 4 }}
          >
            {collapsed ? '→' : '←'}
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '12px 0' }}>
          {navGroups.map(group => (
            <div key={group.label} style={{ marginBottom: 4 }}>
              {!collapsed && (
                <div style={{
                  fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.25)',
                  textTransform: 'uppercase', letterSpacing: '.1em',
                  padding: '10px 20px 4px',
                }}>
                  {group.label}
                </div>
              )}
              {group.items.map(item => (
                <div
                  key={item.key}
                  onClick={() => onSectionChange(item.key)}
                  title={collapsed ? item.label : ''}
                  style={{
                    display: 'flex', alignItems: 'center',
                    justifyContent: collapsed ? 'center' : 'space-between',
                    padding: collapsed ? '10px' : '10px 20px',
                    cursor: 'pointer', margin: '1px 8px', borderRadius: 8,
                    background: activePage === item.key ? 'rgba(26,107,58,0.25)' : 'transparent',
                    borderLeft: `3px solid ${activePage === item.key ? c.green : 'transparent'}`,
                    marginLeft: collapsed ? 8 : 4,
                    transition: 'all .15s',
                  }}
                  onMouseEnter={e => { if (activePage !== item.key) e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                  onMouseLeave={e => { if (activePage !== item.key) e.currentTarget.style.background = 'transparent'; }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: collapsed ? 0 : 10 }}>
                    <span style={{ fontSize: 16 }}>{item.icon}</span>
                    {!collapsed && (
                      <span style={{
                        fontSize: 13, color: activePage === item.key ? c.sideTextActive : c.sideText,
                        fontWeight: activePage === item.key ? 600 : 400,
                      }}>
                        {item.label}
                      </span>
                    )}
                  </div>
                  {!collapsed && item.badge && (
                    <div style={{
                      background: c.orange, color: '#fff', fontSize: 10, fontWeight: 700,
                      padding: '2px 6px', borderRadius: 10, minWidth: 18, textAlign: 'center',
                    }}>
                      {item.badge}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </nav>

        {/* Admin profile */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.07)',
          padding: collapsed ? '14px 0' : '14px 20px',
          display: 'flex', alignItems: 'center', gap: 10,
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}>
          <div style={{
            width: 32, height: 32, background: c.green, borderRadius: 8, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 700, color: '#fff', fontFamily: "'Syne', sans-serif",
          }}>SA</div>
          {!collapsed && (
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Super Admin</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>admin@adpanel.cm</div>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={() => onNavigate('/admin/login')}
              style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)', cursor: 'pointer', fontSize: 14 }}
              title="Déconnexion"
            >⏻</button>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top bar */}
        <header style={{
          height: 64, background: c.white, borderBottom: `1px solid ${c.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 32px', position: 'sticky', top: 0, zIndex: 50,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ fontSize: 13, color: c.muted }}>
              Administration <span style={{ color: c.border, margin: '0 4px' }}>›</span>
              <span style={{ color: c.ink, fontWeight: 500 }}>
                {navGroups.flatMap(g => g.items).find(i => i.key === activePage)?.label || 'Tableau de bord'}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Search */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: c.offwhite, border: `1px solid ${c.border}`,
              borderRadius: 8, padding: '7px 12px',
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c.muted} strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
              <input placeholder="Recherche rapide..." style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: 13, color: c.ink, width: 180, fontFamily: "'DM Sans', sans-serif" }} />
            </div>
            {/* Notif */}
            <div style={{ position: 'relative', cursor: 'pointer' }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8, border: `1px solid ${c.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, background: c.white,
              }}>🔔</div>
              <div style={{
                position: 'absolute', top: -4, right: -4, width: 16, height: 16,
                background: c.orange, borderRadius: '50%', fontSize: 9, fontWeight: 700,
                color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>9</div>
            </div>
            {/* Site link */}
            <button
              onClick={() => onNavigate('/')}
              style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px',
                border: `1px solid ${c.border}`, borderRadius: 8, background: 'transparent',
                fontSize: 12, color: c.muted, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              }}
            >
              ↗ Voir le site
            </button>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, overflowY: 'auto', padding: '28px 32px' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
