// AdPanel — Panel Detail Page
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Tag, Stars, BtnSolid, BtnOutline, StatusBadge } from '../components/UI';

const c = {
  green: '#1A6B3A', greenPale: '#E8F5EE', orange: '#E8630A', orangePale: '#FFF3E8',
  gold: '#C49A00', ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
};

const panelData = {
  id: 1, name: 'Grand Unipôle — Carrefour Obili',
  location: 'Yaoundé, Cameroun', zone: 'Carrefour Obili, Axe Mvolyé',
  type: 'Unipôle', size: '6m × 10m', material: 'Structure métallique',
  lighting: true, visibility: '300m', traffic: '45 000 véh/jour',
  verified: true, status: 'Disponible',
  pricing: { week: 35000, fortnight: 65000, month: 120000, quarter: 300000 },
  rating: 4.9, reviews: 24,
  description: 'Panneau unipôle très visible situé au carrefour Obili, l\'un des axes les plus fréquentés de Yaoundé. Exposition maximale vers la route nationale. Idéal pour campagnes nationales et locales.',
  gradient: `linear-gradient(135deg, #C49A00 0%, #E8630A 100%)`,
};

const reviews = [
  { author: 'Marie Ngo', rating: 5, date: 'Mars 2026', comment: 'Excellent emplacement, très bonne visibilité. Le vendeur a été réactif.' },
  { author: 'Paul Essomba', rating: 5, date: 'Fév. 2026', comment: 'Panneau conforme à la description. Bonne qualité d\'impression.' },
  { author: 'Christelle Biyong', rating: 4, date: 'Jan. 2026', comment: 'Bonne expérience globale. Délai de validation un peu long.' },
];

const relatedPanels = [
  { id: 3, name: 'Totem Double Face — Bvd 20 mai', price: 85000, period: 'quinzaine', location: 'Yaoundé', gradient: `linear-gradient(135deg, #E8630A 0%, #C14A00 100%)` },
  { id: 5, name: 'Abribus Éclairé — Melen', price: 45000, period: 'mois', location: 'Yaoundé', gradient: `linear-gradient(135deg, #1A6B3A 0%, #C49A00 100%)` },
];

const calendar = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  available: ![3, 4, 5, 6, 12, 13, 20, 21, 22].includes(i + 1),
}));

export default function PanelDetailPage({ onNavigate, panelId }) {
  const [selectedDuration, setSelectedDuration] = useState('month');
  const [activeTab, setActiveTab] = useState('details');
  const [msgText, setMsgText] = useState('');
  const panel = panelData;

  const durations = [
    { key: 'week', label: 'Semaine', price: panel.pricing.week },
    { key: 'fortnight', label: 'Quinzaine', price: panel.pricing.fortnight },
    { key: 'month', label: 'Mois', price: panel.pricing.month },
    { key: 'quarter', label: 'Trimestre', price: panel.pricing.quarter },
  ];

  const currentPrice = panel.pricing[selectedDuration];
  const tva = Math.round(currentPrice * 0.1925);
  const total = currentPrice + tva;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: c.offwhite, minHeight: '100vh' }}>
      <Navbar onNavigate={onNavigate} />

      {/* Breadcrumb */}
      <div style={{ padding: '14px 40px', background: c.white, borderBottom: `1px solid ${c.border}`, fontSize: 13, color: c.muted, display: 'flex', gap: 8, alignItems: 'center' }}>
        <span onClick={() => onNavigate('/')} style={{ cursor: 'pointer' }}>Accueil</span>
        <span>›</span>
        <span onClick={() => onNavigate('/explorer')} style={{ cursor: 'pointer' }}>Explorer</span>
        <span>›</span>
        <span style={{ color: c.ink, fontWeight: 500 }}>{panel.name}</span>
      </div>

      <div style={{ padding: '32px 40px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32, alignItems: 'start' }}>
          {/* Left column */}
          <div>
            {/* Panel header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
                  <StatusBadge status={panel.status} />
                  {panel.verified && (
                    <span style={{ background: '#E6F1FB', color: '#185FA5', fontSize: 12, fontWeight: 600, padding: '3px 10px', borderRadius: 12 }}>
                      ✓ Vendeur vérifié
                    </span>
                  )}
                  <Tag variant="muted">{panel.type}</Tag>
                </div>
                <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 800, color: c.ink, marginBottom: 6 }}>
                  {panel.name}
                </h1>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 14, color: c.muted, display: 'flex', alignItems: 'center', gap: 4 }}>
                    📍 {panel.zone}
                  </span>
                  <Stars rating={panel.rating} count={panel.reviews} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ width: 36, height: 36, borderRadius: 8, border: `1.5px solid ${c.border}`, background: c.white, cursor: 'pointer', fontSize: 16 }}>♡</button>
                <button style={{ width: 36, height: 36, borderRadius: 8, border: `1.5px solid ${c.border}`, background: c.white, cursor: 'pointer', fontSize: 16 }}>↗</button>
              </div>
            </div>

            {/* Photo gallery */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 8, marginBottom: 28, borderRadius: 16, overflow: 'hidden' }}>
              <div style={{ height: 280, background: panel.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 160, height: 100, background: 'rgba(255,255,255,0.9)', borderRadius: 6, padding: 14 }}>
                  {[100, 70, 85].map((w, i) => (
                    <div key={i} style={{ height: 10, background: 'rgba(0,0,0,0.15)', borderRadius: 5, marginBottom: 6, width: `${w}%` }} />
                  ))}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: 8 }}>
                {[`linear-gradient(135deg, #1A6B3A, #2A8F4F)`, `linear-gradient(135deg, #E8630A, #C49A00)`].map((g, i) => (
                  <div key={i} style={{ height: 136, background: g, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>Photo {i + 2}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 0, borderBottom: `2px solid ${c.border}`, marginBottom: 24 }}>
              {[
                { key: 'details', label: 'Caractéristiques' },
                { key: 'calendar', label: 'Disponibilités' },
                { key: 'reviews', label: `Avis (${panel.reviews})` },
                { key: 'contact', label: 'Contacter' },
              ].map(tab => (
                <button
                  key={tab.key} onClick={() => setActiveTab(tab.key)}
                  style={{
                    padding: '12px 20px', border: 'none', background: 'transparent',
                    fontSize: 14, fontWeight: activeTab === tab.key ? 600 : 400,
                    color: activeTab === tab.key ? c.green : c.muted,
                    borderBottom: `2px solid ${activeTab === tab.key ? c.green : 'transparent'}`,
                    cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                    marginBottom: -2, transition: 'all .2s',
                  }}
                >{tab.label}</button>
              ))}
            </div>

            {/* Tab content */}
            {activeTab === 'details' && (
              <div>
                <p style={{ fontSize: 15, color: c.muted, lineHeight: 1.7, marginBottom: 24 }}>{panel.description}</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
                  {[
                    { label: 'Format', value: panel.size, icon: '📐' },
                    { label: 'Matériau', value: panel.material, icon: '🏗️' },
                    { label: 'Éclairage', value: panel.lighting ? 'Jour & Nuit' : 'Jour uniquement', icon: '💡' },
                    { label: 'Visibilité', value: panel.visibility, icon: '👁️' },
                    { label: 'Trafic journalier', value: panel.traffic, icon: '🚗' },
                    { label: 'Type', value: panel.type, icon: '📋' },
                  ].map(spec => (
                    <div key={spec.label} style={{
                      background: c.white, border: `1px solid ${c.border}`, borderRadius: 12, padding: '16px',
                    }}>
                      <div style={{ fontSize: 18, marginBottom: 6 }}>{spec.icon}</div>
                      <div style={{ fontSize: 11, color: c.muted, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '.05em', fontWeight: 600 }}>{spec.label}</div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: c.ink }}>{spec.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'calendar' && (
              <div>
                <div style={{ fontSize: 14, color: c.muted, marginBottom: 16 }}>
                  Sélectionnez vos dates de diffusion
                </div>
                <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 14, padding: '20px' }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink, marginBottom: 16, textAlign: 'center' }}>Avril 2026</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, textAlign: 'center' }}>
                    {['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'].map(d => (
                      <div key={d} style={{ fontSize: 12, fontWeight: 600, color: c.muted, paddingBottom: 6 }}>{d}</div>
                    ))}
                    {calendar.map(day => (
                      <div key={day.day} style={{
                        aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        borderRadius: 8, fontSize: 13, fontWeight: 500,
                        background: day.available ? 'transparent' : c.orangePale,
                        color: day.available ? c.ink : c.orange,
                        border: day.available ? `1px solid transparent` : `1px solid ${c.orange}`,
                        cursor: day.available ? 'pointer' : 'not-allowed',
                        transition: 'all .15s',
                      }}
                        onMouseEnter={e => { if (day.available) e.currentTarget.style.background = c.greenPale; }}
                        onMouseLeave={e => { if (day.available) e.currentTarget.style.background = 'transparent'; }}
                      >
                        {day.day}
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 16, marginTop: 16, fontSize: 12, color: c.muted }}>
                    <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <div style={{ width: 12, height: 12, borderRadius: 3, background: c.greenPale, border: `1px solid ${c.green}` }} />
                      Disponible
                    </span>
                    <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <div style={{ width: 12, height: 12, borderRadius: 3, background: c.orangePale, border: `1px solid ${c.orange}` }} />
                      Réservé
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, background: c.white, borderRadius: 14, padding: '20px', border: `1px solid ${c.border}` }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 48, fontWeight: 800, color: c.ink, lineHeight: 1 }}>{panel.rating}</div>
                    <Stars rating={Math.floor(panel.rating)} />
                    <div style={{ fontSize: 12, color: c.muted, marginTop: 4 }}>{panel.reviews} avis</div>
                  </div>
                  <div style={{ flex: 1, paddingLeft: 20, borderLeft: `1px solid ${c.border}` }}>
                    {[5, 4, 3, 2, 1].map(star => (
                      <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                        <span style={{ fontSize: 12, color: c.muted, width: 16 }}>{star}★</span>
                        <div style={{ flex: 1, height: 6, background: c.border, borderRadius: 3 }}>
                          <div style={{ height: '100%', background: c.gold, borderRadius: 3, width: star === 5 ? '75%' : star === 4 ? '20%' : '5%' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {reviews.map((r, i) => (
                  <div key={i} style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 14, padding: '18px', marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 34, height: 34, background: c.greenPale, borderRadius: '50%',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 12, fontWeight: 700, color: c.green,
                        }}>{r.author.split(' ').map(n => n[0]).join('')}</div>
                        <div style={{ fontWeight: 600, fontSize: 14, color: c.ink }}>{r.author}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <Stars rating={r.rating} />
                        <span style={{ fontSize: 12, color: c.muted }}>{r.date}</span>
                      </div>
                    </div>
                    <p style={{ fontSize: 14, color: c.muted, lineHeight: 1.6 }}>{r.comment}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'contact' && (
              <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 14, padding: '24px' }}>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 16, color: c.ink }}>
                  Envoyer un message au vendeur
                </h3>
                <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                  {['Demande de devis', 'Question sur disponibilités', 'Négociation', 'Autre'].map(s => (
                    <button
                      key={s} onClick={() => setMsgText(s + ' : ')}
                      style={{
                        padding: '6px 12px', borderRadius: 20, fontSize: 12, border: `1px solid ${c.border}`,
                        background: 'transparent', cursor: 'pointer', color: c.muted, fontFamily: "'DM Sans', sans-serif",
                      }}
                    >{s}</button>
                  ))}
                </div>
                <textarea
                  value={msgText} onChange={e => setMsgText(e.target.value)}
                  placeholder="Écrivez votre message..."
                  rows={5}
                  style={{
                    width: '100%', border: `1.5px solid ${c.border}`, borderRadius: 10,
                    padding: '12px 14px', fontSize: 14, color: c.ink, resize: 'vertical',
                    fontFamily: "'DM Sans', sans-serif", outline: 'none',
                  }}
                />
                <BtnSolid style={{ marginTop: 12 }}>Envoyer le message →</BtnSolid>
              </div>
            )}
          </div>

          {/* Right column — Booking widget */}
          <div style={{ position: 'sticky', top: 90 }}>
            <div style={{ background: c.white, border: `1.5px solid ${c.border}`, borderRadius: 20, padding: '24px', marginBottom: 16 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, color: c.ink, marginBottom: 4 }}>
                Réserver ce panneau
              </div>
              <div style={{ fontSize: 13, color: c.muted, marginBottom: 20 }}>Sélectionnez une durée</div>

              {/* Duration selector */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 20 }}>
                {durations.map(d => (
                  <button
                    key={d.key} onClick={() => setSelectedDuration(d.key)}
                    style={{
                      padding: '12px 8px', borderRadius: 10, textAlign: 'center',
                      border: `1.5px solid ${selectedDuration === d.key ? c.green : c.border}`,
                      background: selectedDuration === d.key ? c.greenPale : 'transparent',
                      cursor: 'pointer', transition: 'all .15s',
                    }}
                  >
                    <div style={{ fontSize: 12, color: selectedDuration === d.key ? c.green : c.muted, fontWeight: 600 }}>{d.label}</div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, color: selectedDuration === d.key ? c.green : c.ink, marginTop: 2 }}>
                      {d.price.toLocaleString()} XAF
                    </div>
                  </button>
                ))}
              </div>

              {/* Price breakdown */}
              <div style={{ background: c.offwhite, borderRadius: 10, padding: 16, marginBottom: 20 }}>
                {[
                  { label: 'Prix HT', value: currentPrice.toLocaleString() + ' XAF' },
                  { label: 'TVA (19,25%)', value: tva.toLocaleString() + ' XAF' },
                ].map(row => (
                  <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: c.muted, marginBottom: 8 }}>
                    <span>{row.label}</span><span>{row.value}</span>
                  </div>
                ))}
                <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: 10, display: 'flex', justifyContent: 'space-between', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: c.ink }}>
                  <span>Total TTC</span>
                  <span style={{ color: c.green }}>{total.toLocaleString()} XAF</span>
                </div>
              </div>

              <BtnSolid onClick={() => onNavigate('/reserver/' + panel.id)} fullWidth style={{ marginBottom: 10, fontSize: 15, padding: '13px' }}>
                Réserver maintenant →
              </BtnSolid>
              <BtnOutline onClick={() => setActiveTab('contact')} style={{ width: '100%', justifyContent: 'center', display: 'flex', fontSize: 14, padding: '11px' }}>
                Demander un devis
              </BtnOutline>

              <div style={{ textAlign: 'center', marginTop: 14, fontSize: 12, color: c.muted }}>
                🔒 Paiement sécurisé · Facture automatique
              </div>
            </div>

            {/* Vendor card */}
            <div style={{ background: c.white, border: `1.5px solid ${c.border}`, borderRadius: 16, padding: '18px' }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
                <div style={{
                  width: 44, height: 44, background: c.greenPale, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: c.green,
                }}>CA</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: c.ink }}>Cam Affichage SARL</div>
                  <div style={{ fontSize: 12, color: c.muted }}>✓ Vendeur vérifié depuis 2023</div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 12 }}>
                {[
                  { label: 'Taux de réponse', val: '98%' },
                  { label: 'Délai réponse', val: '< 2h' },
                  { label: 'Panneaux', val: '34 actifs' },
                  { label: 'Note moyenne', val: '4.8 ★' },
                ].map(s => (
                  <div key={s.label} style={{ textAlign: 'center', background: c.offwhite, borderRadius: 8, padding: 10 }}>
                    <div style={{ fontWeight: 700, color: c.ink, fontSize: 14 }}>{s.val}</div>
                    <div style={{ color: c.muted, fontSize: 11 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related panels */}
        <div style={{ marginTop: 48 }}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: c.ink, marginBottom: 20 }}>
            Panneaux similaires à Yaoundé
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
            {relatedPanels.map(p => (
              <div
                key={p.id} onClick={() => onNavigate('/panneau/' + p.id)}
                style={{
                  background: c.white, border: `1.5px solid ${c.border}`, borderRadius: 14,
                  overflow: 'hidden', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 0,
                  transition: 'all .2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = c.green; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <div style={{ width: 100, height: 80, background: p.gradient, flexShrink: 0 }} />
                <div style={{ padding: '12px 16px' }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, color: c.ink, marginBottom: 4 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: c.muted }}>📍 {p.location}</div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.green, marginTop: 4 }}>
                    {p.price.toLocaleString()} XAF <span style={{ fontSize: 11, color: c.muted, fontWeight: 400 }}>/ {p.period}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}
