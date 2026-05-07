// AdPanel Admin — Paramètres financiers (5.4)
import React, { useState } from 'react';
import { C, DarkCard, CardHeader, BtnPrimary, BtnGhost, BtnAction, Modal, KpiCard } from '../components/UI';

const promos = [
  { code: 'WELCOME10', discount: 10, type: 'percent', uses: 23, limit: 100, expires: '30 Juin 2026', active: true },
  { code: 'DOUALA2026', discount: 15000, type: 'fixed', uses: 8, limit: 50, expires: '31 Mai 2026', active: true },
  { code: 'RAMADAN25', discount: 25, type: 'percent', uses: 42, limit: 42, expires: '05 Avr 2026', active: false },
  { code: 'NEWVENDOR', discount: 5, type: 'percent', uses: 16, limit: 200, expires: '31 Déc 2026', active: true },
];

const gateways = [
  { id: 'mtn', name: 'MTN Mobile Money', icon: '📱', color: '#FFCC00', status: 'active', fees: '1.5%', volume: '34 200 000 XAF' },
  { id: 'orange', name: 'Orange Money', icon: '🔶', color: '#FF6600', status: 'active', fees: '1.5%', volume: '18 900 000 XAF' },
  { id: 'visa', name: 'Visa / Mastercard', icon: '💳', color: '#1A1F71', status: 'active', fees: '2.5%', volume: '12 400 000 XAF' },
  { id: 'virement', name: 'Virement bancaire', icon: '🏦', color: C.g600, status: 'active', fees: '0%', volume: '4 000 000 XAF' },
];

const categoryRatesInit = [
  { name: 'Unipôle', rate: 12 },
  { name: 'Écran LED', rate: 15 },
  { name: 'Panneau bâche', rate: 10 },
  { name: 'Abribus', rate: 12 },
  { name: 'Totem', rate: 12 },
];

export default function FinancePage() {
  const [tab, setTab] = useState('commission');
  const [globalRate, setGlobalRate] = useState(12);
  const [useGlobal, setUseGlobal] = useState(true);
  const [catRates, setCatRates] = useState(categoryRatesInit);
  const [showAddPromo, setShowAddPromo] = useState(false);
  const [saved, setSaved] = useState(false);
  const [newPromo, setNewPromo] = useState({ code: '', discount: '', type: 'percent', limit: '', expires: '' });

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const tabs = [
    { key: 'commission', label: '💹 Commissions' },
    { key: 'promos', label: '🎟️ Codes promo' },
    { key: 'gateways', label: '💳 Passerelles' },
  ];

  return (
    <div>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 4 }}>Paramètres financiers</h1>
        <p style={{ fontSize: 13, color: C.darkMuted }}>Commissions, promotions et passerelles de paiement</p>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
        <KpiCard icon="💹" value={`${globalRate}%`} label="Commission moyenne" accentColor={C.g600} />
        <KpiCard icon="🎟️" value={promos.filter(p => p.active).length} label="Codes promo actifs" accentColor={C.y500} />
        <KpiCard icon="💳" value="4/4" label="Passerelles actives" accentColor={C.b500} />
        <KpiCard icon="💰" value="2 840 000 XAF" label="Commission ce mois" accentColor={C.g600} />
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: `1px solid ${C.darkBorder}`, marginBottom: 24 }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            padding: '10px 20px', border: 'none', background: 'transparent',
            fontSize: 13, fontWeight: tab === t.key ? 700 : 400,
            color: tab === t.key ? '#fff' : C.darkMuted,
            borderBottom: `2px solid ${tab === t.key ? C.g600 : 'transparent'}`,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", marginBottom: -1,
          }}>{t.label}</button>
        ))}
      </div>

      {/* COMMISSION */}
      {tab === 'commission' && (
        <div style={{ maxWidth: 640 }}>
          <DarkCard pad="24px">
            <CardHeader title="Taux de commission" />
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22, padding: '12px 16px', background: C.darkEl, borderRadius: 10 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <div
                  onClick={() => setUseGlobal(!useGlobal)}
                  style={{
                    width: 44, height: 24, borderRadius: 12, cursor: 'pointer', transition: 'background .2s',
                    background: useGlobal ? C.g600 : C.darkBorder2, position: 'relative',
                  }}
                >
                  <div style={{
                    position: 'absolute', top: 3, left: useGlobal ? 23 : 3,
                    width: 18, height: 18, background: '#fff', borderRadius: '50%', transition: 'left .2s',
                  }} />
                </div>
                <span style={{ fontSize: 14, color: '#fff', fontWeight: 500 }}>Taux unique pour toutes les catégories</span>
              </label>
            </div>

            {useGlobal ? (
              <div>
                <label style={{ fontSize: 11, fontWeight: 700, color: C.darkHint, display: 'block', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '.07em' }}>
                  Taux global
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 10 }}>
                  <input
                    type="range" min="5" max="30" value={globalRate}
                    onChange={e => setGlobalRate(Number(e.target.value))}
                    style={{ flex: 1, accentColor: C.g600 }}
                  />
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, color: C.g300, minWidth: 72, textAlign: 'center' }}>
                    {globalRate}%
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: C.darkHint, marginBottom: 20 }}>
                  <span>5% min</span><span>30% max</span>
                </div>
                <div style={{ background: C.g800bg, border: `1px solid ${C.g600}44`, borderRadius: 10, padding: '12px 16px', fontSize: 13, color: C.g300 }}>
                  💡 Sur 120 000 XAF → commission : <strong>{(120000 * globalRate / 100).toLocaleString()} XAF</strong>
                </div>
              </div>
            ) : (
              <div>
                <p style={{ fontSize: 13, color: C.darkMuted, marginBottom: 16 }}>Taux personnalisé par catégorie :</p>
                {catRates.map((cat, i) => (
                  <div key={cat.name} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 0', borderBottom: `1px solid ${C.darkBorder}` }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: '#fff', width: 130 }}>{cat.name}</span>
                    <input
                      type="range" min="5" max="30" value={cat.rate}
                      onChange={e => { const u = [...catRates]; u[i].rate = Number(e.target.value); setCatRates(u); }}
                      style={{ flex: 1, accentColor: C.g600 }}
                    />
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, color: C.g300, width: 48, textAlign: 'right' }}>
                      {cat.rate}%
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button onClick={handleSave} style={{
              marginTop: 24, background: saved ? '#27AE60' : C.g600, color: '#fff', border: 'none',
              padding: '12px 28px', borderRadius: 9, fontSize: 14, fontWeight: 700, cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif", transition: 'background .3s',
            }}>
              {saved ? '✓ Enregistré !' : 'Enregistrer les modifications'}
            </button>
          </DarkCard>
        </div>
      )}

      {/* CODES PROMO */}
      {tab === 'promos' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
            <BtnPrimary onClick={() => setShowAddPromo(true)}>+ Créer un code promo</BtnPrimary>
          </div>
          <DarkCard pad="0" style={{ overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: C.darkEl }}>
                  {['Code', 'Réduction', 'Utilisation', 'Expiration', 'Statut', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '11px 16px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: C.darkHint, textTransform: 'uppercase', letterSpacing: '.08em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {promos.map(p => (
                  <tr key={p.code} style={{ borderTop: `1px solid ${C.darkBorder}` }}
                    onMouseEnter={e => e.currentTarget.style.background = C.darkEl}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '13px 16px' }}>
                      <code style={{ background: C.darkEl, border: `1px solid ${C.darkBorder2}`, padding: '3px 10px', borderRadius: 6, fontSize: 13, fontWeight: 700, color: '#fff' }}>{p.code}</code>
                    </td>
                    <td style={{ padding: '13px 16px', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: C.g300 }}>
                      {p.type === 'percent' ? `${p.discount}%` : `${p.discount.toLocaleString()} XAF`}
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ flex: 1, height: 5, background: C.darkBorder2, borderRadius: 3 }}>
                          <div style={{ height: '100%', width: `${(p.uses / p.limit) * 100}%`, background: p.uses >= p.limit ? C.r500 : C.g600, borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 11, color: C.darkMuted }}>{p.uses}/{p.limit}</span>
                      </div>
                    </td>
                    <td style={{ padding: '13px 16px', fontSize: 12, color: C.darkMuted }}>{p.expires}</td>
                    <td style={{ padding: '13px 16px' }}>
                      <span style={{ background: p.active ? C.g800bg : C.darkEl, color: p.active ? C.g300 : C.darkMuted, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 12 }}>
                        {p.active ? '● Actif' : '○ Expiré'}
                      </span>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <BtnAction variant="gray" style={{ fontSize: 11, padding: '4px 10px' }}>✏️</BtnAction>
                        <BtnAction variant="red" style={{ fontSize: 11, padding: '4px 10px' }}>🗑️</BtnAction>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DarkCard>
        </div>
      )}

      {/* PASSERELLES */}
      {tab === 'gateways' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {gateways.map(gw => (
            <DarkCard key={gw.id} pad="20px 22px">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ width: 44, height: 44, background: gw.color + '22', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{gw.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: '#fff' }}>{gw.name}</div>
                    <div style={{ fontSize: 12, color: C.darkMuted }}>Frais : {gw.fees}</div>
                  </div>
                </div>
                <span style={{ background: C.g800bg, color: C.g300, fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 12 }}>● Actif</span>
              </div>
              <div style={{ background: C.darkEl, borderRadius: 10, padding: '12px 14px', marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: C.darkMuted, marginBottom: 3 }}>Volume ce mois</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 17, fontWeight: 700, color: C.g300 }}>{gw.volume}</div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <BtnAction variant="gray" style={{ flex: 1 }}>⚙️ Configurer</BtnAction>
                <BtnAction variant="orange" style={{ flex: 1 }}>⏸ Désactiver</BtnAction>
              </div>
            </DarkCard>
          ))}
        </div>
      )}

      {/* Add promo modal */}
      <Modal show={showAddPromo} onClose={() => setShowAddPromo(false)} title="Créer un code promo" width={460}>
        {[
          { label: 'Code promo', key: 'code', placeholder: 'EX: SUMMER20' },
          { label: 'Montant de la réduction', key: 'discount', placeholder: 'Ex: 10' },
          { label: "Limite d'utilisation", key: 'limit', placeholder: 'Ex: 100' },
          { label: "Date d'expiration", key: 'expires', type: 'date' },
        ].map(f => (
          <div key={f.key} style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 11, fontWeight: 700, color: C.darkHint, display: 'block', marginBottom: 7, textTransform: 'uppercase', letterSpacing: '.07em' }}>{f.label}</label>
            <input
              type={f.type || 'text'} placeholder={f.placeholder}
              value={newPromo[f.key]} onChange={e => setNewPromo({ ...newPromo, [f.key]: e.target.value })}
              style={{ width: '100%', background: C.darkEl, border: `1px solid ${C.darkBorder2}`, borderRadius: 9, padding: '10px 12px', fontSize: 13, color: '#fff', outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
            />
          </div>
        ))}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 11, fontWeight: 700, color: C.darkHint, display: 'block', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '.07em' }}>Type</label>
          <div style={{ display: 'flex', gap: 10 }}>
            {[{ k: 'percent', l: '% Pourcentage' }, { k: 'fixed', l: 'XAF Montant fixe' }].map(t => (
              <button key={t.k} onClick={() => setNewPromo({ ...newPromo, type: t.k })} style={{
                flex: 1, padding: '10px', borderRadius: 9,
                border: `1.5px solid ${newPromo.type === t.k ? C.g600 : C.darkBorder2}`,
                background: newPromo.type === t.k ? C.g800bg : 'transparent',
                color: newPromo.type === t.k ? C.g300 : C.darkMuted,
                fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              }}>{t.l}</button>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <BtnGhost onClick={() => setShowAddPromo(false)} style={{ flex: 1 }}>Annuler</BtnGhost>
          <BtnPrimary onClick={() => setShowAddPromo(false)} style={{ flex: 2 }}>Créer le code</BtnPrimary>
        </div>
      </Modal>
    </div>
  );
}
