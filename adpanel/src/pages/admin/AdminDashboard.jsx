// AdPanel — Admin Dashboard (5.3)
import React, { useState } from 'react';

const c = {
  green: '#1A6B3A', greenPale: '#E8F5EE', greenLight: '#2A8F4F',
  orange: '#E8630A', orangePale: '#FFF3E8',
  gold: '#C49A00', goldPale: '#FFF9E0',
  ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
};

const kpis = [
  { label: 'Annonces actives', value: '1 247', icon: '📍', change: '+42', up: true, color: c.green, bg: c.greenPale },
  { label: 'Transactions aujourd\'hui', value: '38', icon: '💳', change: '+12', up: true, color: '#185FA5', bg: '#E6F1FB' },
  { label: 'Revenus de commission', value: '2 840 000', suffix: ' XAF', icon: '💰', change: '+18%', up: true, color: c.green, bg: c.greenPale },
  { label: 'Nouveaux inscrits (24h)', value: '27', icon: '👥', change: '+5', up: true, color: c.orange, bg: c.orangePale },
  { label: 'Litiges en cours', value: '6', icon: '⚖️', change: '-2', up: false, color: '#C0392B', bg: '#FEECEC' },
  { label: 'Vendeurs en attente', value: '9', icon: '⏳', change: '+3', up: false, color: c.orange, bg: c.orangePale },
  { label: 'Taux de conversion', value: '34%', icon: '📊', change: '+2%', up: true, color: c.green, bg: c.greenPale },
  { label: 'Panneaux signalés', value: '3', icon: '🚩', change: '+1', up: false, color: '#C0392B', bg: '#FEECEC' },
];

const monthlyData = [
  { m: 'Jan', rev: 8200000, tx: 210, inscrits: 145 },
  { m: 'Fév', rev: 9800000, tx: 258, inscrits: 183 },
  { m: 'Mar', rev: 11200000, tx: 294, inscrits: 210 },
  { m: 'Avr', rev: 13400000, tx: 341, inscrits: 267 },
  { m: 'Mai', rev: 12100000, tx: 312, inscrits: 241 },
  { m: 'Jui', rev: 14800000, tx: 388, inscrits: 298 },
];
const maxRev = Math.max(...monthlyData.map(d => d.rev));
const maxTx = Math.max(...monthlyData.map(d => d.tx));

// Heatmap zones
const zones = [
  { name: 'Yaoundé — Centre', level: 5, activity: '842 transactions' },
  { name: 'Douala — Akwa', level: 5, activity: '734 transactions' },
  { name: 'Yaoundé — Bastos', level: 4, activity: '521 transactions' },
  { name: 'Douala — Bonanjo', level: 4, activity: '489 transactions' },
  { name: 'Yaoundé — Melen', level: 3, activity: '342 transactions' },
  { name: 'Douala — Deido', level: 3, activity: '298 transactions' },
  { name: 'Yaoundé — Nlongkak', level: 2, activity: '187 transactions' },
  { name: 'Bafoussam Centre', level: 2, activity: '156 transactions' },
  { name: 'Garoua Centre', level: 1, activity: '89 transactions' },
  { name: 'Maroua', level: 1, activity: '54 transactions' },
];

const recentActions = [
  { type: 'validate', user: 'Cam Affichage SARL', action: 'Compte vendeur validé', time: 'Il y a 8 min', icon: '✅' },
  { type: 'new', user: 'Jean Fouda', action: 'Nouveau compte annonceur', time: 'Il y a 22 min', icon: '👤' },
  { type: 'dispute', user: 'Litige #LIT-041', action: 'Ouvert entre Brasseries CM & Régie Plus', time: 'Il y a 45 min', icon: '⚖️' },
  { type: 'flag', user: 'Panneau #PANl-882', action: 'Signalé pour contenu inapproprié', time: 'Il y a 1h', icon: '🚩' },
  { type: 'payment', user: 'Transaction #TXN-4422', action: 'Paiement MTN MoMo confirmé — 143 100 XAF', time: 'Il y a 2h', icon: '💳' },
];

export default function AdminDashboard() {
  const [chartTab, setChartTab] = useState('revenue');

  const heatLevel = (level) => {
    const map = {
      5: { bg: c.green, text: '#fff', label: 'Très actif' },
      4: { bg: '#2A8F4F', text: '#fff', label: 'Actif' },
      3: { bg: '#5AB87A', text: '#fff', label: 'Modéré' },
      2: { bg: '#A5D4B8', text: c.green, label: 'Faible' },
      1: { bg: c.greenPale, text: c.green, label: 'Très faible' },
    };
    return map[level] || map[1];
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 800, color: c.ink, marginBottom: 4 }}>
            Tableau de bord
          </h1>
          <p style={{ fontSize: 14, color: c.muted }}>
            Lundi 13 Avril 2026 · Dernière mise à jour : il y a 2 min
            <span style={{ display: 'inline-block', width: 7, height: 7, background: c.green, borderRadius: '50%', marginLeft: 8, animation: 'pulse 2s infinite' }} />
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {['Aujourd\'hui', '7 jours', '30 jours', 'Annuel'].map((p, i) => (
            <button key={p} style={{
              padding: '7px 14px', borderRadius: 8, fontSize: 12, fontWeight: 500,
              border: `1px solid ${i === 0 ? c.green : c.border}`,
              background: i === 0 ? c.greenPale : 'transparent',
              color: i === 0 ? c.green : c.muted, cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif",
            }}>{p}</button>
          ))}
        </div>
      </div>

      {/* KPI Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        {kpis.map(k => (
          <div key={k.label} style={{
            background: c.white, border: `1px solid ${c.border}`, borderRadius: 14,
            padding: '16px 18px', borderTop: `3px solid ${k.color}`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 36, height: 36, background: k.bg, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17 }}>
                {k.icon}
              </div>
              <span style={{
                fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 10,
                background: k.up ? c.greenPale : '#FEECEC',
                color: k.up ? c.green : '#C0392B',
              }}>
                {k.up ? '↑' : '↓'} {k.change}
              </span>
            </div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: c.ink, marginTop: 12 }}>
              {k.value}{k.suffix}
            </div>
            <div style={{ fontSize: 12, color: c.muted, marginTop: 3 }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Charts + Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20, marginBottom: 20 }}>
        {/* Revenue/TX Chart */}
        <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, padding: '22px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink }}>
              Évolution sur 6 mois
            </h3>
            <div style={{ display: 'flex', gap: 6 }}>
              {[
                { key: 'revenue', label: 'Revenus' },
                { key: 'transactions', label: 'Transactions' },
                { key: 'inscrits', label: 'Inscrits' },
              ].map(tab => (
                <button key={tab.key} onClick={() => setChartTab(tab.key)} style={{
                  padding: '5px 12px', borderRadius: 20, fontSize: 12,
                  border: `1px solid ${chartTab === tab.key ? c.green : c.border}`,
                  background: chartTab === tab.key ? c.greenPale : 'transparent',
                  color: chartTab === tab.key ? c.green : c.muted,
                  cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                }}>{tab.label}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 160, marginBottom: 12 }}>
            {monthlyData.map((d, i) => {
              const val = chartTab === 'revenue' ? d.rev : chartTab === 'transactions' ? d.tx : d.inscrits;
              const max = chartTab === 'revenue' ? maxRev : chartTab === 'transactions' ? maxTx : 300;
              const height = (val / max) * 90;
              return (
                <div key={d.m} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
                  <div style={{ fontSize: 10, color: c.muted }}>
                    {chartTab === 'revenue' ? `${(val / 1000000).toFixed(1)}M` : val}
                  </div>
                  <div
                    style={{
                      width: '100%', height: `${height}%`,
                      background: i === monthlyData.length - 1 ? c.orange : c.green,
                      borderRadius: '6px 6px 0 0', transition: 'height .4s',
                      minHeight: 4,
                    }}
                  />
                  <div style={{ fontSize: 11, color: c.muted }}>{d.m}</div>
                </div>
              );
            })}
          </div>

          {/* Totals */}
          <div style={{ display: 'flex', gap: 24, paddingTop: 14, borderTop: `1px solid ${c.border}` }}>
            {[
              { label: 'Total 6 mois', value: '69 500 000 XAF', color: c.green },
              { label: 'Moyenne/mois', value: '11 583 333 XAF', color: c.muted },
              { label: 'Croissance', value: '+80%', color: c.green },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 11, color: c.muted }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, padding: '22px 20px' }}>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink, marginBottom: 16 }}>
            Activité récente
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {recentActions.map((a, i) => (
              <div key={i} style={{
                display: 'flex', gap: 12, padding: '10px 0',
                borderBottom: i < recentActions.length - 1 ? `1px solid ${c.border}` : 'none',
              }}>
                <div style={{
                  width: 34, height: 34, background: c.offwhite, borderRadius: 9,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 15, flexShrink: 0,
                }}>{a.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: c.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.user}</div>
                  <div style={{ fontSize: 11, color: c.muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.action}</div>
                  <div style={{ fontSize: 10, color: c.border, marginTop: 2 }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, padding: '22px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink }}>
            Carte de chaleur — Zones les plus actives
          </h3>
          <span style={{ fontSize: 12, color: c.muted }}>Basé sur les 30 derniers jours</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
          {zones.map(zone => {
            const s = heatLevel(zone.level);
            return (
              <div key={zone.name} style={{
                background: s.bg, borderRadius: 10, padding: '12px 14px', cursor: 'pointer',
                transition: 'transform .15s',
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <div style={{ display: 'flex', gap: 3 }}>
                    {Array.from({ length: 5 }, (_, i) => (
                      <div key={i} style={{
                        width: 5, height: 12 + i * 2,
                        background: i < zone.level ? (zone.level >= 4 ? 'rgba(255,255,255,0.8)' : s.text) : 'rgba(0,0,0,0.1)',
                        borderRadius: 2,
                      }} />
                    ))}
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 700, color: zone.level >= 3 ? 'rgba(255,255,255,0.7)' : c.muted }}>{s.label}</span>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: s.text, lineHeight: 1.3 }}>{zone.name}</div>
                <div style={{ fontSize: 11, color: zone.level >= 3 ? 'rgba(255,255,255,0.65)' : c.muted, marginTop: 3 }}>{zone.activity}</div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: 16, marginTop: 16, alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: c.muted }}>Intensité :</span>
          {[1, 2, 3, 4, 5].map(l => {
            const s = heatLevel(l);
            return (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 14, height: 14, background: s.bg, borderRadius: 3, border: `1px solid ${c.border}` }} />
                <span style={{ fontSize: 11, color: c.muted }}>{s.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
