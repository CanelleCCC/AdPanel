// AdPanel — Dashboard Vendeur (Régie)
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { StatusBadge, BtnSolid, BtnOutline, Tag } from '../components/UI';

const c = {
  green: '#1A6B3A', greenPale: '#E8F5EE', orange: '#E8630A', orangePale: '#FFF3E8',
  gold: '#C49A00', goldPale: '#FFF9E0', ink: '#0F1A12', muted: '#5A6B5E',
  border: '#D4E0D8', white: '#FFFFFF', offwhite: '#F7FAF8',
};

const kpis = [
  { label: 'Panneaux actifs', value: '12', icon: '📍', trend: '↑ +2 ce mois', trendColor: c.green },
  { label: 'Taux de remplissage', value: '87%', icon: '📊', trend: '↑ +5%', trendColor: c.green },
  { label: 'CA ce mois (XAF)', value: '1 240 000', icon: '💰', trend: '↑ +18%', trendColor: c.green },
  { label: 'Demandes en attente', value: '4', icon: '⏳', trend: 'Répondre < 48h', trendColor: c.orange },
];

const myPanels = [
  { id: 1, name: 'Unipôle Carrefour Obili', zone: 'Yaoundé · Axe Mvolyé', type: 'Unipôle', size: '6m × 10m', status: 'En diffusion', price: 120000, fill: 92, gradient: `linear-gradient(135deg, #C49A00, #E8630A)` },
  { id: 2, name: 'Panneau Bâche — Warda', zone: 'Yaoundé · Warda', type: 'Panneau bâche', size: '4m × 8m', status: 'Disponible', price: 75000, fill: 0, gradient: `linear-gradient(135deg, #1A6B3A, #2A8F4F)` },
  { id: 3, name: 'Écran LED Akwa', zone: 'Douala · Akwa', type: 'Écran LED', size: '4m × 6m', status: 'Réservé', price: 280000, fill: 100, gradient: `linear-gradient(135deg, #E8630A, #C14A00)` },
  { id: 4, name: 'Abribus Nlongkak', zone: 'Yaoundé · Nlongkak', type: 'Abribus', size: '1.2m × 1.8m', status: 'Disponible', price: 35000, fill: 0, gradient: `linear-gradient(135deg, #C49A00, #1A6B3A)` },
];

const pendingRequests = [
  { id: 'REQ-001', client: 'Brasseries du Cameroun', panel: 'Unipôle Carrefour Obili', period: '01 Mai → 01 Juin 2026', amount: 143100, date: 'Il y a 3h' },
  { id: 'REQ-002', client: 'Société Orange Cameroun', panel: 'Écran LED Akwa', period: '15 Mai → 15 Juin 2026', amount: 334040, date: 'Il y a 6h' },
  { id: 'REQ-003', client: 'Entreprise Batouli', panel: 'Abribus Nlongkak', period: '20 Mai → 20 Juin 2026', amount: 53718, date: 'Hier' },
];

const monthlyRevenue = [420000, 580000, 730000, 690000, 850000, 1240000];
const months = ['Nov', 'Déc', 'Jan', 'Fév', 'Mar', 'Avr'];
const maxRev = Math.max(...monthlyRevenue);

const sideNav = [
  { icon: '🏠', label: 'Tableau de bord', key: 'dashboard' },
  { icon: '📍', label: 'Mes panneaux', key: 'panels' },
  { icon: '📋', label: 'Demandes', key: 'requests', badge: 4 },
  { icon: '📅', label: 'Calendrier', key: 'calendar' },
  { icon: '💬', label: 'Messages', key: 'messages', badge: 1 },
  { icon: '💰', label: 'Revenus', key: 'revenue' },
  { icon: '📊', label: 'Statistiques', key: 'stats' },
  { icon: '⚙️', label: 'Paramètres', key: 'settings' },
];

export default function DashboardVendeur({ onNavigate }) {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [processingReq, setProcessingReq] = useState(null);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: c.offwhite, minHeight: '100vh' }}>
      <Navbar onNavigate={onNavigate} />

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 65px)' }}>
        {/* Sidebar */}
        <aside style={{ width: 220, flexShrink: 0, background: c.white, borderRight: `1px solid ${c.border}`, padding: '24px 0' }}>
          {/* Vendor profile */}
          <div style={{ padding: '0 20px 20px', borderBottom: `1px solid ${c.border}`, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 42, height: 42, background: c.greenPale, borderRadius: 10,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 13, color: c.green,
              }}>CA</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: c.ink }}>Cam Affichage</div>
                <div style={{ fontSize: 11, color: c.muted, display: 'flex', gap: 4, alignItems: 'center' }}>
                  <span style={{ color: c.green }}>✓</span> Vendeur vérifié
                </div>
              </div>
            </div>
          </div>

          {sideNav.map(item => (
            <div
              key={item.key} onClick={() => setActiveSection(item.key)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 20px', cursor: 'pointer',
                background: activeSection === item.key ? c.greenPale : 'transparent',
                borderLeft: `3px solid ${activeSection === item.key ? c.green : 'transparent'}`,
                transition: 'all .15s',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 15 }}>{item.icon}</span>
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

        {/* Main */}
        <main style={{ flex: 1, padding: '32px 40px', overflow: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
            <div>
              <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 800, color: c.ink, marginBottom: 4 }}>
                Tableau de bord vendeur
              </h1>
              <p style={{ fontSize: 14, color: c.muted }}>Cam Affichage SARL · Avril 2026</p>
            </div>
            <BtnSolid onClick={() => {}}>+ Ajouter un panneau</BtnSolid>
          </div>

          {/* KPIs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
            {kpis.map(k => (
              <div key={k.label} style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 14, padding: '18px 20px' }}>
                <span style={{ fontSize: 22 }}>{k.icon}</span>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: c.ink, marginTop: 8 }}>{k.value}</div>
                <div style={{ fontSize: 12, color: c.muted, marginTop: 2 }}>{k.label}</div>
                <div style={{ fontSize: 11, color: k.trendColor, marginTop: 6, fontWeight: 600 }}>{k.trend}</div>
              </div>
            ))}
          </div>

          {/* Two columns: Revenue chart + Pending requests */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
            {/* Revenue chart */}
            <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, padding: '20px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink }}>Revenus mensuels</h2>
                <div style={{ fontSize: 12, color: c.muted, background: c.offwhite, border: `1px solid ${c.border}`, padding: '4px 12px', borderRadius: 6 }}>6 derniers mois</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 120, marginBottom: 10 }}>
                {monthlyRevenue.map((rev, i) => (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
                    <div style={{ fontSize: 9, color: c.muted, whiteSpace: 'nowrap' }}>{(rev / 1000).toFixed(0)}k</div>
                    <div style={{
                      width: '100%', height: `${(rev / maxRev) * 85}%`,
                      background: i === 5 ? c.orange : c.green,
                      borderRadius: '4px 4px 0 0', transition: 'all .3s',
                    }} />
                    <div style={{ fontSize: 10, color: c.muted }}>{months[i]}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 16, fontSize: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 10, height: 10, background: c.green, borderRadius: 2 }} />
                  <span style={{ color: c.muted }}>Mois normaux</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 10, height: 10, background: c.orange, borderRadius: 2 }} />
                  <span style={{ color: c.muted }}>Mois en cours</span>
                </div>
              </div>
            </div>

            {/* Pending requests */}
            <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, padding: '20px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink }}>Demandes en attente</h2>
                <div style={{ background: c.orangePale, color: c.orange, fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 10 }}>
                  {pendingRequests.length} nouvelles
                </div>
              </div>
              {pendingRequests.map(req => (
                <div key={req.id} style={{ borderBottom: `1px solid ${c.border}`, paddingBottom: 14, marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13, color: c.ink }}>{req.client}</div>
                      <div style={{ fontSize: 11, color: c.muted }}>{req.panel} · {req.date}</div>
                      <div style={{ fontSize: 11, color: c.muted }}>{req.period}</div>
                    </div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 700, color: c.green, textAlign: 'right' }}>
                      {req.amount.toLocaleString()} XAF
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      onClick={() => setProcessingReq(req.id)}
                      style={{
                        flex: 1, padding: '7px', borderRadius: 8, border: 'none',
                        background: c.green, color: '#fff', fontSize: 12, fontWeight: 600,
                        cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      ✓ Accepter
                    </button>
                    <button style={{
                      flex: 1, padding: '7px', borderRadius: 8,
                      border: `1px solid ${c.border}`, background: 'transparent',
                      fontSize: 12, color: c.muted, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                    }}>
                      ✕ Refuser
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* My panels */}
          <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ padding: '20px 24px', borderBottom: `1px solid ${c.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, color: c.ink }}>Mes panneaux</h2>
              <button style={{
                padding: '8px 16px', borderRadius: 8, border: `1.5px solid ${c.green}`,
                background: c.greenPale, color: c.green, fontSize: 13, fontWeight: 600,
                cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              }}>+ Ajouter un panneau</button>
            </div> 
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: c.offwhite }}>
                  {['Panneau', 'Type', 'Tarif/mois', 'Taux remplissage', 'Statut', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '12px 20px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '.06em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {myPanels.map(p => (
                  <tr key={p.id} style={{ borderTop: `1px solid ${c.border}`, transition: 'background .15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = c.offwhite}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '14px 20px' }}>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        <div style={{ width: 44, height: 32, background: p.gradient, borderRadius: 6, flexShrink: 0 }} />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13, color: c.ink }}>{p.name}</div>
                          <div style={{ fontSize: 11, color: c.muted }}>📍 {p.zone}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 20px' }}><Tag variant="muted">{p.type}</Tag></td>
                    <td style={{ padding: '14px 20px', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 13, color: c.green }}>
                      {p.price.toLocaleString()} XAF
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ flex: 1, height: 6, background: c.border, borderRadius: 3 }}>
                          <div style={{ height: '100%', width: `${p.fill}%`, background: p.fill > 80 ? c.green : p.fill > 40 ? c.gold : c.orange, borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 12, color: c.muted, minWidth: 32 }}>{p.fill}%</span>
                      </div>
                    </td>
                    <td style={{ padding: '14px 20px' }}><StatusBadge status={p.status} /></td>
                    <td style={{ padding: '14px 20px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button style={{ padding: '5px 10px', borderRadius: 6, border: `1px solid ${c.border}`, background: 'transparent', fontSize: 12, cursor: 'pointer', color: c.muted }}>✏️ Éditer</button>
                        <button style={{ padding: '5px 10px', borderRadius: 6, border: `1px solid ${c.border}`, background: 'transparent', fontSize: 12, cursor: 'pointer', color: c.muted }}>📊 Stats</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
