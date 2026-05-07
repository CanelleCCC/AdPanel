// AdPanel Admin — Journal d'activité
import React, { useState } from 'react';
import { C, DarkCard } from '../components/UI';

const logs = [
  { time: '13 Avr 2026 14:32', admin: 'Super Admin', action: 'Validation compte vendeur', target: 'Cam Affichage SARL', type: 'success' },
  { time: '13 Avr 2026 13:10', admin: 'Super Admin', action: 'Suspension utilisateur', target: 'Display Yaoundé', type: 'warning' },
  { time: '13 Avr 2026 11:45', admin: 'Super Admin', action: 'Modification taux commission', target: '12% → 13% (global)', type: 'info' },
  { time: '13 Avr 2026 10:00', admin: 'Super Admin', action: 'Suppression avis signalé', target: 'REV-098', type: 'danger' },
  { time: '12 Avr 2026 16:00', admin: 'Super Admin', action: 'Remboursement émis', target: 'Litige LIT-034 — 42 974 XAF', type: 'success' },
  { time: '12 Avr 2026 15:22', admin: 'Super Admin', action: 'Création code promo', target: 'NEWVENDOR — 5%', type: 'info' },
  { time: '12 Avr 2026 14:00', admin: 'Super Admin', action: 'Bannissement utilisateur', target: 'Compte #USR-229', type: 'danger' },
  { time: '12 Avr 2026 10:30', admin: 'Super Admin', action: 'Mise à jour page CGU', target: '/cgu — v2.1', type: 'info' },
  { time: '11 Avr 2026 17:00', admin: 'Super Admin', action: 'Panneau approuvé après signalement', target: 'PANl-770', type: 'success' },
  { time: '11 Avr 2026 15:45', admin: 'Super Admin', action: 'Désactivation passerelle', target: 'Test gateway (sandbox)', type: 'warning' },
];

const typeStyle = {
  success: { bg: C.g800bg, color: C.g300, dot: C.g400 },
  warning: { bg: '#2A1E00', color: '#F7C675', dot: C.y500 },
  info:    { bg: C.b100bg, color: '#64B5F6', dot: C.b500 },
  danger:  { bg: C.r100bg, color: '#EF9A9A', dot: C.r500 },
};

export default function LogsPage() {
  const [typeFilter, setTypeFilter] = useState('tous');
  const [search, setSearch] = useState('');

  const filtered = logs.filter(l =>
    (typeFilter === 'tous' || l.type === typeFilter) &&
    (l.action.toLowerCase().includes(search.toLowerCase()) || l.target.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 4 }}>Journal d'activité</h1>
        <p style={{ fontSize: 13, color: C.darkMuted }}>Toutes les actions effectuées par les administrateurs</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: 220, display: 'flex', alignItems: 'center', gap: 8, background: C.darkCard, border: `1px solid ${C.darkBorder2}`, borderRadius: 9, padding: '8px 14px' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={C.darkHint} strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher dans les logs..." style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: 13, color: '#fff', flex: 1, fontFamily: "'DM Sans', sans-serif" }} />
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {[
            { k: 'tous', l: 'Tous' },
            { k: 'success', l: '✅ Succès' },
            { k: 'info', l: 'ℹ️ Info' },
            { k: 'warning', l: '⚠️ Avert.' },
            { k: 'danger', l: '🚨 Danger' },
          ].map(f => (
            <button key={f.k} onClick={() => setTypeFilter(f.k)} style={{
              padding: '7px 14px', borderRadius: 8, fontSize: 12,
              border: `1px solid ${typeFilter === f.k ? C.g600 : C.darkBorder2}`,
              background: typeFilter === f.k ? C.g800bg : 'transparent',
              color: typeFilter === f.k ? C.g300 : C.darkMuted,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            }}>{f.l}</button>
          ))}
        </div>
        <span style={{ fontSize: 12, color: C.darkHint }}>{filtered.length} entrée(s)</span>
      </div>

      <DarkCard pad="0" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: C.darkEl }}>
              {['Date & heure', 'Admin', 'Action', 'Cible / Détail', 'Type'].map(h => (
                <th key={h} style={{ padding: '11px 18px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: C.darkHint, textTransform: 'uppercase', letterSpacing: '.08em', whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((log, i) => {
              const s = typeStyle[log.type];
              return (
                <tr key={i} style={{ borderTop: `1px solid ${C.darkBorder}`, transition: 'background .12s' }}
                  onMouseEnter={e => e.currentTarget.style.background = C.darkEl}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '12px 18px', fontSize: 12, color: C.darkMuted, whiteSpace: 'nowrap' }}>{log.time}</td>
                  <td style={{ padding: '12px 18px', fontSize: 13, fontWeight: 600, color: '#fff' }}>{log.admin}</td>
                  <td style={{ padding: '12px 18px', fontSize: 13, color: C.darkText }}>{log.action}</td>
                  <td style={{ padding: '12px 18px', fontSize: 12, color: C.darkMuted }}>{log.target}</td>
                  <td style={{ padding: '12px 18px' }}>
                    <span style={{ background: s.bg, color: s.color, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 5, width: 'fit-content' }}>
                      <div style={{ width: 5, height: 5, borderRadius: '50%', background: s.dot }} />
                      {log.type.charAt(0).toUpperCase() + log.type.slice(1)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </DarkCard>
    </div>
  );
}
