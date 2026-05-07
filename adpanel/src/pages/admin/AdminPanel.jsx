// AdPanel — Admin Panel (Main entry point)
import React, { useState } from 'react';
import AdminLayout from './AdminLayout';
import AdminDashboard from './AdminDashboard';
import AdminUsers from './AdminUsers';
import AdminContent from './AdminContent';
import AdminFinance from './AdminFinance';
import AdminDisputes from './AdminDisputes';

// Placeholder for sections not yet built separately
function Placeholder({ title, desc }) {
  const c = { ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8', offwhite: '#F7FAF8', white: '#FFFFFF' };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 400 }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>🔧</div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: c.ink, marginBottom: 8 }}>{title}</h2>
      <p style={{ color: c.muted, fontSize: 14, maxWidth: 380, textAlign: 'center' }}>{desc}</p>
    </div>
  );
}

function AdminLogs() {
  const c = { ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8', white: '#FFFFFF', offwhite: '#F7FAF8', green: '#1A6B3A', greenPale: '#E8F5EE', orange: '#E8630A' };
  const logs = [
    { time: '13 Avr 2026 14:32', admin: 'Super Admin', action: 'Validation compte vendeur', target: 'Cam Affichage SARL', type: 'success' },
    { time: '13 Avr 2026 13:10', admin: 'Super Admin', action: 'Suspension utilisateur', target: 'Display Yaoundé', type: 'warning' },
    { time: '13 Avr 2026 11:45', admin: 'Super Admin', action: 'Modification taux commission', target: '12% → 13% (global)', type: 'info' },
    { time: '13 Avr 2026 10:00', admin: 'Super Admin', action: 'Suppression avis signalé', target: 'REV-098', type: 'danger' },
    { time: '12 Avr 2026 16:00', admin: 'Super Admin', action: 'Remboursement émis', target: 'Litige LIT-034 — 42 974 XAF', type: 'success' },
    { time: '12 Avr 2026 15:22', admin: 'Super Admin', action: 'Création code promo', target: 'NEWVENDOR — 5%', type: 'info' },
  ];
  const typeStyle = { success: { bg: c.greenPale, color: c.green }, warning: { bg: '#FFF9E0', color: '#C49A00' }, info: { bg: '#E6F1FB', color: '#185FA5' }, danger: { bg: '#FEECEC', color: '#C0392B' } };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: c.ink, marginBottom: 4 }}>Journal d'activité</h1>
        <p style={{ fontSize: 14, color: c.muted }}>Toutes les actions effectuées par les administrateurs</p>
      </div>
      <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: c.offwhite }}>
              {['Date & heure', 'Administrateur', 'Action', 'Cible', 'Type'].map(h => (
                <th key={h} style={{ padding: '12px 18px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '.06em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {logs.map((log, i) => {
              const s = typeStyle[log.type];
              return (
                <tr key={i} style={{ borderTop: `1px solid ${c.border}` }}
                  onMouseEnter={e => e.currentTarget.style.background = c.offwhite}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '12px 18px', fontSize: 12, color: c.muted, whiteSpace: 'nowrap' }}>{log.time}</td>
                  <td style={{ padding: '12px 18px', fontSize: 13, fontWeight: 600, color: c.ink }}>{log.admin}</td>
                  <td style={{ padding: '12px 18px', fontSize: 13, color: c.ink }}>{log.action}</td>
                  <td style={{ padding: '12px 18px', fontSize: 12, color: c.muted }}>{log.target}</td>
                  <td style={{ padding: '12px 18px' }}>
                    <span style={{ background: s.bg, color: s.color, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 12 }}>
                      {log.type.charAt(0).toUpperCase() + log.type.slice(1)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AdminPanel({ onNavigate }) {
  const [section, setSection] = useState('dashboard');

  const renderSection = () => {
    switch (section) {
      case 'dashboard': return <AdminDashboard />;
      case 'analytics': return <Placeholder title="Analytiques avancées" desc="Rapports détaillés, exports CSV/PDF, comparaisons de périodes." />;
      case 'users': return <AdminUsers />;
      case 'panels': return <AdminContent />;
      case 'reviews': return <AdminContent />;
      case 'content': return <AdminContent />;
      case 'finance': return <AdminFinance />;
      case 'promos': return <AdminFinance />;
      case 'gateways': return <AdminFinance />;
      case 'disputes': return <AdminDisputes />;
      case 'logs': return <AdminLogs />;
      default: return <AdminDashboard />;
    }
  };

  return (
    <AdminLayout activePage={section} onNavigate={onNavigate} onSectionChange={setSection}>
      {renderSection()}
    </AdminLayout>
  );
}
