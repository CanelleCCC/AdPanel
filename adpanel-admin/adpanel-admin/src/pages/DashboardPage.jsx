// AdPanel Admin — Tableau de bord (5.3)
import React, { useState } from 'react';
import { C, KpiCard, DarkCard, CardHeader, BarChart } from '../components/UI';

const kpis = [
  { icon: '📍', value: '1 247', label: 'Annonces actives', trend: '+42', up: true, accentColor: C.g600 },
  { icon: '💳', value: '38', label: "Transactions aujourd'hui", trend: '+12', up: true, accentColor: C.b500 },
  { icon: '💰', value: '2 840 000 XAF', label: 'Revenus de commission', trend: '+18%', up: true, accentColor: C.g600 },
  { icon: '👥', value: '27', label: 'Nouveaux inscrits (24h)', trend: '+5', up: true, accentColor: C.o500 },
  { icon: '⚖️', value: '6', label: 'Litiges en cours', trend: '-2', up: false, accentColor: C.r500 },
  { icon: '⏳', value: '9', label: 'Vendeurs en attente', trend: '+3', up: false, accentColor: C.y500 },
  { icon: '📊', value: '34%', label: 'Taux de conversion', trend: '+2%', up: true, accentColor: C.g600 },
  { icon: '🚩', value: '3', label: 'Panneaux signalés', trend: '+1', up: false, accentColor: C.r500 },
];

const chartData = {
  revenue: [
    { label: 'Nov', val: 8200000, label2: '8.2M' },
    { label: 'Déc', val: 9800000, label2: '9.8M' },
    { label: 'Jan', val: 11200000, label2: '11.2M' },
    { label: 'Fév', val: 13400000, label2: '13.4M' },
    { label: 'Mar', val: 12100000, label2: '12.1M' },
    { label: 'Avr', val: 14800000, label2: '14.8M', accent: true },
  ],
  transactions: [
    { label: 'Nov', val: 210, label2: '210' },
    { label: 'Déc', val: 258, label2: '258' },
    { label: 'Jan', val: 294, label2: '294' },
    { label: 'Fév', val: 341, label2: '341' },
    { label: 'Mar', val: 312, label2: '312' },
    { label: 'Avr', val: 388, label2: '388', accent: true },
  ],
  inscrits: [
    { label: 'Nov', val: 145, label2: '145' },
    { label: 'Déc', val: 183, label2: '183' },
    { label: 'Jan', val: 210, label2: '210' },
    { label: 'Fév', val: 267, label2: '267' },
    { label: 'Mar', val: 241, label2: '241' },
    { label: 'Avr', val: 298, label2: '298', accent: true },
  ],
};

const zones = [
  { name: 'Yaoundé — Centre-ville', level: 5, txn: '842 txn' },
  { name: 'Douala — Akwa', level: 5, txn: '734 txn' },
  { name: 'Yaoundé — Bastos', level: 4, txn: '521 txn' },
  { name: 'Douala — Bonanjo', level: 4, txn: '489 txn' },
  { name: 'Yaoundé — Melen', level: 3, txn: '342 txn' },
  { name: 'Douala — Deido', level: 3, txn: '298 txn' },
  { name: 'Yaoundé — Nlongkak', level: 2, txn: '187 txn' },
  { name: 'Bafoussam Centre', level: 2, txn: '156 txn' },
  { name: 'Garoua Centre', level: 1, txn: '89 txn' },
  { name: 'Maroua', level: 1, txn: '54 txn' },
];

const recentActivity = [
  { icon: '✅', text: 'Cam Affichage SARL — compte validé', time: '8 min' },
  { icon: '👤', text: 'Nouveau compte : Jean Fouda (annonceur)', time: '22 min' },
  { icon: '⚖️', text: 'Litige #LIT-041 ouvert — Brasseries CM', time: '45 min' },
  { icon: '🚩', text: 'Panneau #PANl-882 signalé', time: '1h' },
  { icon: '💳', text: 'Paiement confirmé #TXN-4422 — 143 100 XAF', time: '2h' },
  { icon: '⏸', text: 'Suspension : Display Yaoundé', time: '3h' },
];

const heatColor = [
  null,
  { bg: C.g800bg, text: C.g200, border: `${C.g600}33` },
  { bg: '#0D3020', text: '#7ED6A8', border: `${C.g600}44` },
  { bg: '#0F4220', text: C.g300, border: `${C.g500}55` },
  { bg: '#1A5E34', text: '#A5F3C4', border: `${C.g400}66` },
  { bg: C.g600, text: '#fff', border: `${C.g500}88` },
];

export default function DashboardPage() {
  const [chartTab, setChartTab] = useState('revenue');
  const [period, setPeriod] = useState("Aujourd'hui");
  const data = chartData[chartTab];
  const maxVal = Math.max(...data.map(d => d.val));

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 4 }}>Tableau de bord</h1>
          <p style={{ fontSize: 13, color: C.darkMuted }}>
            Lundi 13 Avril 2026 · MAJ il y a 2 min
            <span style={{ display: 'inline-block', width: 7, height: 7, background: C.g400, borderRadius: '50%', marginLeft: 8, animation: 'pulse 2s infinite', verticalAlign: 'middle' }} />
          </p>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {["Aujourd'hui", '7 jours', '30 jours', 'Annuel'].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{
              padding: '7px 14px', borderRadius: 8, fontSize: 12, fontWeight: 500,
              border: `1px solid ${period === p ? C.g600 : C.darkBorder2}`,
              background: period === p ? C.g800bg : 'transparent',
              color: period === p ? C.g300 : C.darkMuted, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            }}>{p}</button>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
        {kpis.map(k => <KpiCard key={k.label} {...k} />)}
      </div>

      {/* Chart + Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 18, marginBottom: 18 }}>
        {/* Chart */}
        <DarkCard pad="20px 22px">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: '#fff' }}>Évolution 6 mois</h3>
            <div style={{ display: 'flex', gap: 5 }}>
              {[
                { key: 'revenue', label: 'Revenus' },
                { key: 'transactions', label: 'Transactions' },
                { key: 'inscrits', label: 'Inscrits' },
              ].map(tab => (
                <button key={tab.key} onClick={() => setChartTab(tab.key)} style={{
                  padding: '5px 12px', borderRadius: 20, fontSize: 11,
                  border: `1px solid ${chartTab === tab.key ? C.g600 : C.darkBorder}`,
                  background: chartTab === tab.key ? C.g800bg : 'transparent',
                  color: chartTab === tab.key ? C.g300 : C.darkMuted, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                }}>{tab.label}</button>
              ))}
            </div>
          </div>
          <BarChart data={data} maxVal={maxVal} height={130} />
          <div style={{ display: 'flex', gap: 20, marginTop: 14, paddingTop: 14, borderTop: `1px solid ${C.darkBorder}` }}>
            {[
              { label: 'Total 6 mois', v: chartTab === 'revenue' ? '69,5M XAF' : chartTab === 'transactions' ? '1 803 txn' : '1 344 inscrits' },
              { label: 'Croissance', v: '+80%' },
              { label: 'Mois record', v: 'Avril 2026' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: C.g300 }}>{s.v}</div>
                <div style={{ fontSize: 11, color: C.darkHint }}>{s.label}</div>
              </div>
            ))}
          </div>
        </DarkCard>

        {/* Activity feed */}
        <DarkCard pad="20px">
          <CardHeader title="Activité récente" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {recentActivity.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 11, padding: '9px 0', borderBottom: i < recentActivity.length - 1 ? `1px solid ${C.darkBorder}` : 'none' }}>
                <div style={{ width: 30, height: 30, background: C.darkEl, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, flexShrink: 0 }}>{a.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, color: C.darkText, lineHeight: 1.35, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{a.text}</div>
                  <div style={{ fontSize: 10, color: C.darkHint, marginTop: 2 }}>il y a {a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </DarkCard>
      </div>

      {/* Heatmap */}
      <DarkCard pad="20px 22px">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: '#fff' }}>Carte de chaleur — Zones les plus actives</h3>
          <span style={{ fontSize: 11, color: C.darkMuted }}>30 derniers jours</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
          {zones.map(z => {
            const s = heatColor[z.level];
            return (
              <div key={z.name} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 10, padding: '12px 14px', cursor: 'pointer', transition: 'transform .15s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              >
                {/* signal bars */}
                <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', marginBottom: 8 }}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <div key={i} style={{ width: 4, height: 6 + i * 3, background: i < z.level ? s.text : `${s.text}33`, borderRadius: 1 }} />
                  ))}
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: s.text, lineHeight: 1.3, marginBottom: 3 }}>{z.name}</div>
                <div style={{ fontSize: 11, color: `${s.text}99` }}>{z.txn}</div>
              </div>
            );
          })}
        </div>
        {/* Legend */}
        <div style={{ display: 'flex', gap: 14, marginTop: 14, alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: C.darkHint }}>Intensité :</span>
          {[1, 2, 3, 4, 5].map(l => {
            const labels = ['Très faible', 'Faible', 'Modéré', 'Actif', 'Très actif'];
            return (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 12, height: 12, background: heatColor[l].bg, border: `1px solid ${heatColor[l].border}`, borderRadius: 3 }} />
                <span style={{ fontSize: 10, color: C.darkHint }}>{labels[l - 1]}</span>
              </div>
            );
          })}
        </div>
      </DarkCard>
    </div>
  );
}
