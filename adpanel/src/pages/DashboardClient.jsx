// AdPanel — Dashboard Client (Annonceur)
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { StatusBadge, BtnSolid, BtnOutline, Tag } from '../components/UI';

const c = {
  green: '#1A6B3A', greenPale: '#E8F5EE', orange: '#E8630A', orangePale: '#FFF3E8',
  gold: '#C49A00', ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
};

const reservations = [
  { id: 'ADPl-2026-04-8742', panel: 'Grand Unipôle — Carrefour Obili', location: 'Yaoundé · Axe Mvolyé', start: '10 Avr 2026', end: '10 Mai 2026', amount: 143100, status: 'En diffusion', gradient: `linear-gradient(135deg, #C49A00, #E8630A)` },
  { id: 'ADPl-2026-03-5421', panel: 'Écran LED Sandaga', location: 'Douala · Akwa', start: '01 Mar 2026', end: '01 Avr 2026', amount: 334040, status: 'Terminée', gradient: `linear-gradient(135deg, #1A6B3A, #2A8F4F)` },
];

const kpis = [
  { label: 'Réservations actives', value: '3', icon: '📋', trend: '+1 ce mois' },
  { label: 'Total dépensé (2026)', value: '632 382', suffix: 'XAF', icon: '💰', trend: '+18%' },
  { label: 'Panneaux utilisés', value: '7', icon: '📍', trend: 'dans 3 villes' },
  { label: 'Note moyenne reçue', value: '4.8', suffix: '★', icon: '⭐', trend: 'par vos vendeurs' },
];

const notifications = [
  { type: 'success', msg: 'Votre panneau Obili est en cours de diffusion', time: 'Il y a 2h' },
  { type: 'info', msg: 'Devis reçu pour Totem Bvd 20 mai — 85 000 XAF/mois', time: 'Il y a 5h' },
  { type: 'warning', msg: 'Réservation Abribus Melen en attente de confirmation', time: 'Hier' },
];

const sideNav = [
  { icon: '🏠', label: 'Tableau de bord', key: 'dashboard' },
  { icon: '📋', label: 'Mes réservations', key: 'reservations' },
  { icon: '🔍', label: 'Explorer', key: 'explore' },
  { icon: '💬', label: 'Messages', key: 'messages', badge: 2 },
  { icon: '🔔', label: 'Notifications', key: 'notifications', badge: 3 },
  { icon: '📄', label: 'Factures', key: 'invoices' },
  { icon: '⚙️', label: 'Mon profil', key: 'profile' },
];

export default function DashboardClient({ onNavigate }) {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [activeTab, setActiveTab] = useState('all');

  const filteredReservations = activeTab === 'all' ? reservations :
    reservations.filter(r => r.status.toLowerCase().includes(activeTab));

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: c.offwhite, minHeight: '100vh' }}>
      <Navbar onNavigate={onNavigate} />

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 65px)' }}>
        {/* Sidebar */}
        <aside style={{
          width: 220, flexShrink: 0, background: c.white, borderRight: `1px solid ${c.border}`,
          padding: '24px 0',
        }}>
          {/* User */}
          <div style={{ padding: '0 20px 20px', borderBottom: `1px solid ${c.border}`, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 40, height: 40, background: c.greenPale, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: c.green,
              }}>JC</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: c.ink }}>Tcheuwoua Sandrine</div>
                <div style={{ fontSize: 12, color: c.muted }}>Annonceur</div>
              </div>
            </div>
          </div>

          {sideNav.map(item => (
            <div
              key={item.key}
              onClick={() => { setActiveSection(item.key); if (item.key === 'explore') onNavigate('/explorer'); }}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '11px 20px', cursor: 'pointer',
                background: activeSection === item.key ? c.greenPale : 'transparent',
                borderLeft: `3px solid ${activeSection === item.key ? c.green : 'transparent'}`,
                transition: 'all .15s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                <span style={{ fontSize: 13, fontWeight: activeSection === item.key ? 600 : 400, color: activeSection === item.key ? c.green : c.muted }}>
                  {item.label}
                </span>
              </div>
              {item.badge && (
                <div style={{ background: c.orange, color: '#fff', fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 10 }}>
                  {item.badge}
                </div>
              )}
            </div>
          ))}
        </aside>

        {/* Main area */}
        <main style={{ flex: 1, padding: '32px 40px', overflow: 'auto' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
            <div>
              <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 800, color: c.ink, marginBottom: 4 }}>
                Bonjour Tcheuwoua Sandrine
              </h1>
              <p style={{ fontSize: 14, color: c.muted }}>Voici un aperçu de vos campagnes publicitaires</p>
            </div>
            <BtnSolid onClick={() => onNavigate('/explorer')}>+ Nouvelle réservation</BtnSolid>
          </div>

          {/* KPIs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
            {kpis.map(k => (
              <div key={k.label} style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 14, padding: '18px 20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <span style={{ fontSize: 20 }}>{k.icon}</span>
                </div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: c.ink }}>
                  {k.value}{k.suffix && <span style={{ fontSize: 14, color: k.suffix === '★' ? c.gold : c.green }}>{k.suffix}</span>}
                </div>
                <div style={{ fontSize: 12, color: c.muted, marginTop: 2 }}>{k.label}</div>
                <div style={{ fontSize: 11, color: c.green, marginTop: 6 }}>{k.trend}</div>
              </div>
            ))}
          </div>

          {/* Reservations table */}
          <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, overflow: 'hidden', marginBottom: 24 }}>
            <div style={{ padding: '20px 24px', borderBottom: `1px solid ${c.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, color: c.ink }}>Mes réservations</h2>
              <div style={{ display: 'flex', gap: 6 }}>
                {[
                  { key: 'all', label: 'Toutes' },
                  { key: 'diffusion', label: 'En cours' },
                  { key: 'attente', label: 'En attente' },
                  { key: 'terminée', label: 'Terminées' },
                ].map(tab => (
                  <button
                    key={tab.key} onClick={() => setActiveTab(tab.key)}
                    style={{
                      padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 500,
                      border: `1px solid ${activeTab === tab.key ? c.green : c.border}`,
                      background: activeTab === tab.key ? c.greenPale : 'transparent',
                      color: activeTab === tab.key ? c.green : c.muted, cursor: 'pointer',
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >{tab.label}</button>
                ))}
              </div>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: c.offwhite }}>
                  {['Panneau', 'Période', 'Montant TTC', 'Statut', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '12px 20px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '.06em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reservations.map((r, i) => (
                  <tr
                    key={r.id}
                    style={{ borderTop: `1px solid ${c.border}`, transition: 'background .15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = c.offwhite}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '14px 20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 40, height: 30, background: r.gradient, borderRadius: 6, flexShrink: 0 }} />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13, color: c.ink }}>{r.panel}</div>
                          <div style={{ fontSize: 11, color: c.muted }}>📍 {r.location}</div>
                          <div style={{ fontSize: 10, color: c.muted }}>{r.id}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 20px', fontSize: 13, color: c.muted }}>
                      <div>{r.start}</div>
                      <div>→ {r.end}</div>
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, color: c.green }}>
                        {r.amount.toLocaleString()} XAF
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px' }}><StatusBadge status={r.status} /></td>
                    <td style={{ padding: '14px 20px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button style={{ padding: '5px 12px', borderRadius: 7, border: `1px solid ${c.border}`, background: 'transparent', fontSize: 12, cursor: 'pointer', color: c.muted }}>Détails</button>
                        <button style={{ padding: '5px 12px', borderRadius: 7, border: `1px solid ${c.border}`, background: 'transparent', fontSize: 12, cursor: 'pointer', color: c.muted }}>📄 Facture</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Notifications */}
          <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, padding: '20px 24px' }}>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, color: c.ink, marginBottom: 16 }}>Notifications récentes</h2>
            {notifications.map((n, i) => {
              const styles = {
                success: { bg: c.greenPale, icon: '✅', border: '#A5D4B8' },
                info: { bg: '#E6F1FB', icon: 'ℹ️', border: '#B5D4F4' },
                warning: { bg: c.orangePale, icon: '⚠️', border: '#F5C4B3' },
              };
              const s = styles[n.type];
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 16px',
                  background: s.bg, border: `1px solid ${s.border}`, borderRadius: 10, marginBottom: 10,
                }}>
                  <span style={{ fontSize: 16, flexShrink: 0 }}>{s.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: c.ink, fontWeight: 500 }}>{n.msg}</div>
                    <div style={{ fontSize: 11, color: c.muted, marginTop: 2 }}>{n.time}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
