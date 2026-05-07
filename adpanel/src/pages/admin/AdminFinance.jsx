// AdPanel — Admin Paramètres Financiers (5.4)
import React, { useState } from 'react';

const c = {
  green: '#1A6B3A', greenPale: '#E8F5EE',
  orange: '#E8630A', orangePale: '#FFF3E8',
  gold: '#C49A00', goldPale: '#FFF9E0',
  ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
};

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
  { id: 'virement', name: 'Virement bancaire', icon: '🏦', color: '#1A6B3A', status: 'active', fees: '0%', volume: '4 000 000 XAF' },
];

const commissionCategories = [
  { name: 'Unipôle', rate: 12 },
  { name: 'Écran LED', rate: 15 },
  { name: 'Panneau bâche', rate: 10 },
  { name: 'Abribus', rate: 12 },
  { name: 'Totem', rate: 12 },
];

export default function AdminFinance() {
  const [tab, setTab] = useState('commission');
  const [globalRate, setGlobalRate] = useState(12);
  const [useGlobal, setUseGlobal] = useState(true);
  const [categoryRates, setCategoryRates] = useState(commissionCategories);
  const [showAddPromo, setShowAddPromo] = useState(false);
  const [newPromo, setNewPromo] = useState({ code: '', discount: '', type: 'percent', limit: '', expires: '' });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { key: 'commission', label: '💹 Taux de commission' },
    { key: 'promos', label: '🎟️ Codes promotionnels' },
    { key: 'gateways', label: '💳 Passerelles de paiement' },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: c.ink, marginBottom: 4 }}>Paramètres financiers</h1>
        <p style={{ fontSize: 14, color: c.muted }}>Commissions, promotions et passerelles de paiement</p>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Commission moyenne', value: `${globalRate}%`, icon: '💹', color: c.green },
          { label: 'Codes promo actifs', value: promos.filter(p => p.active).length, icon: '🎟️', color: c.gold },
          { label: 'Passerelles actives', value: gateways.filter(g => g.status === 'active').length + '/4', icon: '💳', color: '#185FA5' },
          { label: 'Commission ce mois', value: '2 840 000 XAF', icon: '💰', color: c.green },
        ].map(k => (
          <div key={k.label} style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 14, padding: '16px 18px', borderTop: `3px solid ${k.color}` }}>
            <div style={{ fontSize: 22, marginBottom: 8 }}>{k.icon}</div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: c.ink }}>{k.value}</div>
            <div style={{ fontSize: 12, color: c.muted, marginTop: 2 }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 0, borderBottom: `2px solid ${c.border}`, marginBottom: 24 }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            padding: '11px 20px', border: 'none', background: 'transparent',
            fontSize: 13, fontWeight: tab === t.key ? 700 : 400,
            color: tab === t.key ? c.green : c.muted,
            borderBottom: `2px solid ${tab === t.key ? c.green : 'transparent'}`,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", marginBottom: -2,
          }}>{t.label}</button>
        ))}
      </div>

      {/* COMMISSION */}
      {tab === 'commission' && (
        <div style={{ maxWidth: 640 }}>
          <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, padding: '24px', marginBottom: 20 }}>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink, marginBottom: 20 }}>Taux global de commission</h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input type="checkbox" checked={useGlobal} onChange={e => setUseGlobal(e.target.checked)} style={{ width: 18, height: 18, accentColor: c.green }} />
                <span style={{ fontSize: 14, fontWeight: 500, color: c.ink }}>Appliquer un taux unique à toutes les catégories</span>
              </label>
            </div>

            {useGlobal ? (
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 8 }}>Taux de commission global</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <input
                    type="range" min="5" max="30" value={globalRate}
                    onChange={e => setGlobalRate(Number(e.target.value))}
                    style={{ flex: 1, accentColor: c.green }}
                  />
                  <div style={{
                    fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800,
                    color: c.green, minWidth: 64, textAlign: 'center',
                  }}>{globalRate}%</div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: c.muted, marginTop: 4 }}>
                  <span>5% (minimum)</span><span>30% (maximum)</span>
                </div>

                <div style={{ background: c.greenPale, borderRadius: 10, padding: '12px 16px', marginTop: 16, fontSize: 13, color: c.green }}>
                  💡 Sur une transaction de 120 000 XAF, la commission perçue sera de <strong>{(120000 * globalRate / 100).toLocaleString()} XAF</strong>
                </div>
              </div>
            ) : (
              <div>
                <p style={{ fontSize: 13, color: c.muted, marginBottom: 16 }}>Définissez un taux personnalisé par type de panneau :</p>
                {categoryRates.map((cat, i) => (
                  <div key={cat.name} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 0', borderBottom: `1px solid ${c.border}` }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: c.ink, width: 140 }}>{cat.name}</span>
                    <input
                      type="range" min="5" max="30" value={cat.rate}
                      onChange={e => {
                        const updated = [...categoryRates];
                        updated[i].rate = Number(e.target.value);
                        setCategoryRates(updated);
                      }}
                      style={{ flex: 1, accentColor: c.green }}
                    />
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, color: c.green, width: 48, textAlign: 'right' }}>
                      {cat.rate}%
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={handleSave}
              style={{
                marginTop: 24, background: saved ? '#27AE60' : c.green, color: '#fff', border: 'none',
                padding: '12px 28px', borderRadius: 10, fontSize: 14, fontWeight: 700,
                cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", transition: 'background .3s',
              }}
            >
              {saved ? '✓ Enregistré !' : 'Enregistrer les modifications'}
            </button>
          </div>
        </div>
      )}

      {/* PROMOS */}
      {tab === 'promos' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
            <button onClick={() => setShowAddPromo(true)} style={{ background: c.green, color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
              + Créer un code promo
            </button>
          </div>

          <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: c.offwhite }}>
                  {['Code', 'Réduction', 'Utilisations', 'Expiration', 'Statut', 'Actions'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '.06em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {promos.map(promo => (
                  <tr key={promo.code} style={{ borderTop: `1px solid ${c.border}` }}>
                    <td style={{ padding: '13px 16px' }}>
                      <code style={{ background: c.offwhite, padding: '3px 10px', borderRadius: 6, fontSize: 13, fontWeight: 700, color: c.ink }}>{promo.code}</code>
                    </td>
                    <td style={{ padding: '13px 16px', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: c.green }}>
                      {promo.type === 'percent' ? `${promo.discount}%` : `${promo.discount.toLocaleString()} XAF`}
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ flex: 1, height: 5, background: c.border, borderRadius: 3 }}>
                          <div style={{ height: '100%', width: `${(promo.uses / promo.limit) * 100}%`, background: promo.uses >= promo.limit ? '#C0392B' : c.green, borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 11, color: c.muted }}>{promo.uses}/{promo.limit}</span>
                      </div>
                    </td>
                    <td style={{ padding: '13px 16px', fontSize: 12, color: c.muted }}>{promo.expires}</td>
                    <td style={{ padding: '13px 16px' }}>
                      <span style={{
                        background: promo.active ? c.greenPale : c.offwhite,
                        color: promo.active ? c.green : c.muted,
                        fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 12,
                      }}>
                        {promo.active ? '● Actif' : '○ Expiré'}
                      </span>
                    </td>
                    <td style={{ padding: '13px 16px' }}>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${c.border}`, background: 'transparent', fontSize: 11, color: c.muted, cursor: 'pointer' }}>✏️</button>
                        <button style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: '#FEECEC', fontSize: 11, color: '#C0392B', cursor: 'pointer', fontWeight: 600 }}>🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Add promo modal */}
          {showAddPromo && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              onClick={e => { if (e.target === e.currentTarget) setShowAddPromo(false); }}>
              <div style={{ background: c.white, borderRadius: 20, padding: 32, width: 460 }}>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, color: c.ink, marginBottom: 24 }}>Créer un code promo</h3>
                {[
                  { label: 'Code promo', key: 'code', placeholder: 'EX: SUMMER20' },
                  { label: 'Montant de la réduction', key: 'discount', placeholder: 'Ex: 10' },
                  { label: 'Limite d\'utilisation', key: 'limit', placeholder: 'Ex: 100' },
                  { label: 'Date d\'expiration', key: 'expires', type: 'date' },
                ].map(f => (
                  <div key={f.key} style={{ marginBottom: 14 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 6 }}>{f.label}</label>
                    <input
                      type={f.type || 'text'} placeholder={f.placeholder}
                      value={newPromo[f.key]} onChange={e => setNewPromo({ ...newPromo, [f.key]: e.target.value })}
                      style={{ width: '100%', border: `1.5px solid ${c.border}`, borderRadius: 9, padding: '10px 12px', fontSize: 13, color: c.ink, outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
                    />
                  </div>
                ))}
                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 6 }}>Type de réduction</label>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {[{ k: 'percent', l: '% Pourcentage' }, { k: 'fixed', l: 'XAF Montant fixe' }].map(t => (
                      <button key={t.k} onClick={() => setNewPromo({ ...newPromo, type: t.k })} style={{
                        flex: 1, padding: '10px', borderRadius: 9,
                        border: `2px solid ${newPromo.type === t.k ? c.green : c.border}`,
                        background: newPromo.type === t.k ? c.greenPale : 'transparent',
                        color: newPromo.type === t.k ? c.green : c.muted,
                        fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                      }}>{t.l}</button>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button onClick={() => setShowAddPromo(false)} style={{ flex: 1, background: 'transparent', border: `1px solid ${c.border}`, padding: '11px', borderRadius: 9, cursor: 'pointer', color: c.muted, fontFamily: "'DM Sans', sans-serif" }}>Annuler</button>
                  <button onClick={() => setShowAddPromo(false)} style={{ flex: 2, background: c.green, color: '#fff', border: 'none', padding: '11px', borderRadius: 9, fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>Créer le code promo</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* GATEWAYS */}
      {tab === 'gateways' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {gateways.map(gw => (
            <div key={gw.id} style={{ background: c.white, border: `1.5px solid ${c.border}`, borderRadius: 16, padding: '20px 22px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ width: 44, height: 44, background: gw.color + '20', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{gw.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: c.ink }}>{gw.name}</div>
                    <div style={{ fontSize: 12, color: c.muted }}>Frais : {gw.fees}</div>
                  </div>
                </div>
                <span style={{ background: c.greenPale, color: c.green, fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 12 }}>● Actif</span>
              </div>

              <div style={{ background: c.offwhite, borderRadius: 10, padding: '12px 14px', marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: c.muted, marginBottom: 2 }}>Volume ce mois</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 17, fontWeight: 700, color: c.green }}>{gw.volume}</div>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ flex: 1, padding: '8px', borderRadius: 8, border: `1px solid ${c.border}`, background: 'transparent', fontSize: 12, color: c.muted, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                  ⚙️ Configurer
                </button>
                <button style={{ flex: 1, padding: '8px', borderRadius: 8, border: 'none', background: c.orangePale, color: c.orange, fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                  ⏸ Désactiver
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
