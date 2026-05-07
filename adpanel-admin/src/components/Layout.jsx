// AdPanel Admin — Sidebar Layout
import React, { useState } from 'react';
import { C } from './UI';

const navGroups = [
  { label: 'Vue globale', items: [
    { key: 'dashboard', icon: '📊', label: 'Tableau de bord' },
    { key: 'analytics', icon: '📈', label: 'Analytiques' },
  ]},
  { label: 'Gestion', items: [
    { key: 'users', icon: '👥', label: 'Utilisateurs', badge: 3 },
    { key: 'panels', icon: '📍', label: 'Panneaux & contenu', badge: 5 },
    { key: 'reviews', icon: '⭐', label: 'Avis & signalements', badge: 2 },
  ]},
  { label: 'Finance', items: [
    { key: 'finance', icon: '💹', label: 'Commissions' },
    { key: 'promos', icon: '🎟️', label: 'Codes promo' },
    { key: 'gateways', icon: '💳', label: 'Passerelles' },
  ]},
  { label: 'Support', items: [
    { key: 'disputes', icon: '⚖️', label: 'Litiges', badge: 4 },
    { key: 'logs', icon: '🗂️', label: "Journal d'activité" },
  ]},
];

export default function Layout({ children, section, onSection, onLogout }) {
  const [collapsed, setCollapsed] = useState(false);
  const currentLabel = navGroups.flatMap(g => g.items).find(i => i.key === section)?.label || 'Tableau de bord';

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: C.dark }}>
      {/* SIDEBAR */}
      <aside style={{
        width: collapsed ? 60 : 232, flexShrink: 0, background: C.darkSide,
        borderRight: `1px solid ${C.darkBorder}`, display: 'flex', flexDirection: 'column',
        transition: 'width .25s', overflow: 'hidden', position: 'sticky', top: 0, height: '100vh',
      }}>
        {/* Logo */}
        <div style={{ height: 60, borderBottom: `1px solid ${C.darkBorder}`, display: 'flex', alignItems: 'center', padding: collapsed ? '0 14px' : '0 18px', justifyContent: collapsed ? 'center' : 'space-between', flexShrink: 0 }}>
          {!collapsed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 28, height: 28, background: C.g600, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="white"><rect x="2" y="3" width="20" height="13" rx="2"/><rect x="10" y="16" width="4" height="5"/><rect x="6" y="21" width="12" height="2" rx="1"/></svg>
              </div>
              <div>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 800, color: '#fff' }}>Ad<span style={{ color: C.o500 }}>Panel</span></span>
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.1em', color: C.g300, textTransform: 'uppercase' }}>Administration</div>
              </div>
            </div>
          )}
          <button onClick={() => setCollapsed(!collapsed)} style={{ background: 'none', border: 'none', color: C.darkHint, cursor: 'pointer', fontSize: 14, padding: 4, flexShrink: 0 }}>
            {collapsed ? '▶' : '◀'}
          </button>
        </div>

        {/* Nav groups */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '10px 0' }}>
          {navGroups.map(group => (
            <div key={group.label} style={{ marginBottom: 2 }}>
              {!collapsed && (
                <div style={{ fontSize: 9, fontWeight: 700, color: C.darkHint, textTransform: 'uppercase', letterSpacing: '.1em', padding: '8px 18px 4px' }}>{group.label}</div>
              )}
              {group.items.map(item => {
                const active = section === item.key;
                return (
                  <div key={item.key} onClick={() => onSection(item.key)} title={collapsed ? item.label : ''} style={{
                    display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between',
                    padding: collapsed ? '10px 0' : '9px 18px', margin: '1px 8px', borderRadius: 8, cursor: 'pointer',
                    background: active ? C.g800bg : 'transparent',
                    borderLeft: `2px solid ${active ? C.g600 : 'transparent'}`,
                    marginLeft: collapsed ? 8 : 4, transition: 'all .15s',
                  }}
                    onMouseEnter={e => { if (!active) e.currentTarget.style.background = C.darkEl; }}
                    onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: collapsed ? 0 : 10 }}>
                      <span style={{ fontSize: 15 }}>{item.icon}</span>
                      {!collapsed && <span style={{ fontSize: 13, color: active ? '#fff' : C.darkMuted, fontWeight: active ? 600 : 400 }}>{item.label}</span>}
                    </div>
                    {!collapsed && item.badge && (
                      <div style={{ background: C.o500, color: '#fff', fontSize: 10, fontWeight: 800, padding: '1px 6px', borderRadius: 10 }}>{item.badge}</div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Admin profile */}
        <div style={{ borderTop: `1px solid ${C.darkBorder}`, padding: collapsed ? '14px 0' : '14px 18px', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0, justifyContent: collapsed ? 'center' : 'flex-start' }}>
          <div style={{ width: 32, height: 32, background: C.g600, borderRadius: 8, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, color: '#fff', fontFamily: "'Syne', sans-serif" }}>SA</div>
          {!collapsed && (
            <>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Super Admin</div>
                <div style={{ fontSize: 10, color: C.darkHint }}>admin@adpanel.cm</div>
              </div>
              <button onClick={onLogout} title="Déconnexion" style={{ background: 'none', border: 'none', color: C.darkHint, cursor: 'pointer', fontSize: 15 }}>⏻</button>
            </>
          )}
        </div>
      </aside>

      {/* MAIN */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Topbar */}
        <header style={{ height: 60, background: C.darkCard, borderBottom: `1px solid ${C.darkBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', position: 'sticky', top: 0, zIndex: 50, flexShrink: 0 }}>
          <div style={{ fontSize: 13, color: C.darkHint }}>
            Administration <span style={{ margin: '0 5px', color: C.darkBorder }}>›</span>
            <span style={{ color: '#fff', fontWeight: 600 }}>{currentLabel}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: C.darkEl, border: `1px solid ${C.darkBorder}`, borderRadius: 8, padding: '6px 12px' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={C.darkHint} strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input placeholder="Recherche rapide..." style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: 13, color: '#fff', width: 160, fontFamily: "'DM Sans', sans-serif" }} />
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{ width: 36, height: 36, background: C.darkEl, border: `1px solid ${C.darkBorder}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 15 }}>🔔</div>
              <div style={{ position: 'absolute', top: -3, right: -3, width: 16, height: 16, background: C.o500, borderRadius: '50%', fontSize: 9, fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>9</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: C.darkMuted }}>
              <div style={{ width: 7, height: 7, background: C.g400, borderRadius: '50%', animation: 'pulse 2s infinite' }} />
              Live
            </div>
          </div>
        </header>
        <main style={{ flex: 1, overflowY: 'auto', padding: '28px 32px', background: C.dark }}>
          {children}
        </main>
      </div>
    </div>
  );
}
