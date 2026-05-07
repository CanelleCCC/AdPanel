// AdPanel — Admin Gestion du Contenu (5.2)
import React, { useState } from 'react';

const c = {
  green: '#1A6B3A', greenPale: '#E8F5EE',
  orange: '#E8630A', orangePale: '#FFF3E8',
  gold: '#C49A00', goldPale: '#FFF9E0',
  ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
};

const flaggedPanels = [
  { id: 'PANl-882', name: 'Panneau Bâche — Carrefour Terminus', vendor: 'Régie Alpha', reason: 'Photos ne correspondent pas à la réalité', date: '12 Avr 2026', reports: 3 },
  { id: 'PANl-741', name: 'Unipôle — Axe Nsimalen', vendor: 'Display Yaounde', reason: 'Prix affiché incorrect / trompeur', date: '11 Avr 2026', reports: 1 },
  { id: 'PANl-623', name: 'LED Screen — Bonanjo', vendor: 'Douala Médias', reason: 'Panneau indisponible malgré le statut actif', date: '10 Avr 2026', reports: 5 },
];

const panelTypes = [
  { id: 1, name: 'Unipôle', count: 312, active: true },
  { id: 2, name: 'Écran LED', count: 87, active: true },
  { id: 3, name: 'Panneau bâche', count: 520, active: true },
  { id: 4, name: 'Abribus', count: 145, active: true },
  { id: 5, name: 'Totem', count: 176, active: true },
  { id: 6, name: 'Mobilier urbain', count: 0, active: false },
];

const cities = [
  { name: 'Yaoundé', zones: ['Centre-ville', 'Bastos', 'Melen', 'Mvolyé', 'Nlongkak', 'Obili', 'Mvog-Mbi'], panels: 641, active: true },
  { name: 'Douala', zones: ['Akwa', 'Bonanjo', 'Deido', 'Bali', 'New Bell', 'Bonabéri'], panels: 489, active: true },
  { name: 'Bafoussam', zones: ['Centre'], panels: 58, active: true },
  { name: 'Garoua', zones: ['Centre'], panels: 34, active: true },
  { name: 'Maroua', zones: ['Centre'], panels: 25, active: true },
];

const flaggedReviews = [
  { id: 'REV-112', author: 'Utilisateur inconnu', content: 'Contenu suspect avec lien externe...', panel: 'LED Screen Bonanjo', date: '12 Avr' },
  { id: 'REV-098', author: 'Pierre Fotso', content: 'Avis négatif potentiellement faux/concurrent...', panel: 'Unipôle Obili', date: '11 Avr' },
];

const staticPages = [
  { name: 'Page d\'accueil', slug: '/', lastEdit: '01 Avr 2026' },
  { name: 'Conditions Générales d\'Utilisation', slug: '/cgu', lastEdit: '15 Fév 2026' },
  { name: 'Politique de confidentialité', slug: '/privacy', lastEdit: '15 Fév 2026' },
  { name: 'Comment ça marche', slug: '/comment-ca-marche', lastEdit: '20 Mar 2026' },
  { name: 'À propos d\'AdPanel', slug: '/about', lastEdit: '10 Jan 2026' },
  { name: 'Centre d\'aide', slug: '/help', lastEdit: '05 Mar 2026' },
];

export default function AdminContent() {
  const [tab, setTab] = useState('panels');
  const [editCity, setEditCity] = useState(null);
  const [editPage, setEditPage] = useState(null);
  const [newType, setNewType] = useState('');
  const [newCity, setNewCity] = useState('');

  const tabs = [
    { key: 'panels', label: '📍 Panneaux signalés', badge: flaggedPanels.length },
    { key: 'categories', label: '🗂️ Catégories & villes' },
    { key: 'reviews', label: '⭐ Avis signalés', badge: flaggedReviews.length },
    { key: 'pages', label: '📄 Pages statiques' },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: c.ink, marginBottom: 4 }}>Gestion du contenu</h1>
        <p style={{ fontSize: 14, color: c.muted }}>Modération des annonces, catégories, avis et contenus statiques</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 0, borderBottom: `2px solid ${c.border}`, marginBottom: 24 }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            padding: '11px 20px', border: 'none', background: 'transparent',
            fontSize: 13, fontWeight: tab === t.key ? 700 : 400,
            color: tab === t.key ? c.green : c.muted,
            borderBottom: `2px solid ${tab === t.key ? c.green : 'transparent'}`,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            marginBottom: -2, display: 'flex', alignItems: 'center', gap: 8,
          }}>
            {t.label}
            {t.badge && <span style={{ background: c.orange, color: '#fff', fontSize: 10, fontWeight: 700, padding: '1px 6px', borderRadius: 10 }}>{t.badge}</span>}
          </button>
        ))}
      </div>

      {/* PANELS SIGNALÉS */}
      {tab === 'panels' && (
        <div>
          {flaggedPanels.map(panel => (
            <div key={panel.id} style={{
              background: c.white, border: `1px solid ${c.border}`, borderRadius: 14,
              padding: '18px 20px', marginBottom: 14,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink }}>{panel.name}</span>
                    <span style={{ background: '#FEECEC', color: '#C0392B', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 10 }}>
                      🚩 {panel.reports} signalement(s)
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: c.muted }}>#{panel.id} · Vendeur : {panel.vendor} · {panel.date}</div>
                </div>
              </div>
              <div style={{ background: '#FFF9E0', border: '1px solid #E8D084', borderRadius: 9, padding: '10px 14px', marginBottom: 14 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#C49A00' }}>Motif signalé : </span>
                <span style={{ fontSize: 12, color: c.ink }}>{panel.reason}</span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ padding: '7px 16px', borderRadius: 8, border: 'none', background: c.greenPale, color: c.green, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                  ✓ Approuver le panneau
                </button>
                <button style={{ padding: '7px 16px', borderRadius: 8, border: 'none', background: c.orangePale, color: c.orange, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                  ⏸ Suspendre l'annonce
                </button>
                <button style={{ padding: '7px 16px', borderRadius: 8, border: 'none', background: '#FEECEC', color: '#C0392B', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                  🗑️ Supprimer
                </button>
                <button style={{ padding: '7px 16px', borderRadius: 8, border: `1px solid ${c.border}`, background: 'transparent', color: c.muted, fontSize: 12, cursor: 'pointer' }}>
                  💬 Contacter le vendeur
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CATEGORIES & VILLES */}
      {tab === 'categories' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {/* Panel types */}
          <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, padding: '20px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink }}>Types de panneaux</h3>
            </div>
            {panelTypes.map(type => (
              <div key={type.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${c.border}` }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: type.active ? c.green : c.muted }} />
                  <span style={{ fontSize: 13, color: c.ink, fontWeight: 500 }}>{type.name}</span>
                  <span style={{ fontSize: 11, color: c.muted }}>({type.count} panneaux)</span>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${c.border}`, background: 'transparent', fontSize: 11, color: c.muted, cursor: 'pointer' }}>✏️</button>
                  <button style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: type.active ? c.orangePale : c.greenPale, fontSize: 11, color: type.active ? c.orange : c.green, cursor: 'pointer', fontWeight: 600 }}>
                    {type.active ? 'Désactiver' : 'Activer'}
                  </button>
                </div>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <input
                value={newType} onChange={e => setNewType(e.target.value)}
                placeholder="Nouveau type..."
                style={{ flex: 1, border: `1px solid ${c.border}`, borderRadius: 8, padding: '8px 12px', fontSize: 13, color: c.ink, outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
              />
              <button style={{ background: c.green, color: '#fff', border: 'none', padding: '8px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>+ Ajouter</button>
            </div>
          </div>

          {/* Cities */}
          <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, padding: '20px 22px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink }}>Villes & zones</h3>
            </div>
            {cities.map(city => (
              <div key={city.name} style={{ padding: '10px 0', borderBottom: `1px solid ${c.border}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: editCity === city.name ? 8 : 0 }}>
                  <div>
                    <span style={{ fontWeight: 600, fontSize: 13, color: c.ink }}>{city.name}</span>
                    <span style={{ fontSize: 11, color: c.muted, marginLeft: 8 }}>{city.panels} panneaux</span>
                  </div>
                  <button onClick={() => setEditCity(editCity === city.name ? null : city.name)} style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${c.border}`, background: 'transparent', fontSize: 11, color: c.muted, cursor: 'pointer' }}>
                    {editCity === city.name ? 'Fermer' : '✏️ Zones'}
                  </button>
                </div>
                {editCity === city.name && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                    {city.zones.map(z => (
                      <span key={z} style={{
                        background: c.greenPale, color: c.green, fontSize: 11, fontWeight: 600,
                        padding: '3px 10px', borderRadius: 12, display: 'flex', gap: 6, alignItems: 'center',
                      }}>
                        {z}
                        <span style={{ cursor: 'pointer', color: '#C0392B' }}>✕</span>
                      </span>
                    ))}
                    <span style={{ background: c.offwhite, color: c.muted, fontSize: 11, padding: '3px 10px', borderRadius: 12, cursor: 'pointer', border: `1px dashed ${c.border}` }}>
                      + Ajouter
                    </span>
                  </div>
                )}
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <input
                value={newCity} onChange={e => setNewCity(e.target.value)}
                placeholder="Nouvelle ville..."
                style={{ flex: 1, border: `1px solid ${c.border}`, borderRadius: 8, padding: '8px 12px', fontSize: 13, color: c.ink, outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
              />
              <button style={{ background: c.green, color: '#fff', border: 'none', padding: '8px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>+ Ajouter</button>
            </div>
          </div>
        </div>
      )}

      {/* AVIS SIGNALÉS */}
      {tab === 'reviews' && (
        <div>
          {flaggedReviews.map(r => (
            <div key={r.id} style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 14, padding: '18px 20px', marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: c.ink }}>{r.author}</div>
                  <div style={{ fontSize: 12, color: c.muted }}>Sur : {r.panel} · {r.date}</div>
                </div>
                <span style={{ background: '#FEECEC', color: '#C0392B', fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 10 }}>🚩 Signalé</span>
              </div>
              <div style={{ background: c.offwhite, borderRadius: 9, padding: '10px 14px', marginBottom: 14, fontSize: 13, color: c.muted, fontStyle: 'italic' }}>
                "{r.content}"
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button style={{ padding: '7px 14px', borderRadius: 8, border: 'none', background: c.greenPale, color: c.green, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>✓ Garder l'avis</button>
                <button style={{ padding: '7px 14px', borderRadius: 8, border: 'none', background: '#FEECEC', color: '#C0392B', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>🗑️ Supprimer</button>
                <button style={{ padding: '7px 14px', borderRadius: 8, border: `1px solid ${c.border}`, background: 'transparent', color: c.muted, fontSize: 12, cursor: 'pointer' }}>👁️ Voir le contexte</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PAGES STATIQUES */}
      {tab === 'pages' && (
        <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: c.offwhite }}>
                {['Page', 'URL', 'Dernière modification', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '12px 18px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '.06em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {staticPages.map(page => (
                <tr key={page.slug} style={{ borderTop: `1px solid ${c.border}` }}
                  onMouseEnter={e => e.currentTarget.style.background = c.offwhite}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '13px 18px', fontSize: 13, fontWeight: 600, color: c.ink }}>{page.name}</td>
                  <td style={{ padding: '13px 18px', fontSize: 12, color: c.muted, fontFamily: 'monospace' }}>{page.slug}</td>
                  <td style={{ padding: '13px 18px', fontSize: 12, color: c.muted }}>{page.lastEdit}</td>
                  <td style={{ padding: '13px 18px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => setEditPage(page)} style={{ padding: '5px 12px', borderRadius: 7, border: 'none', background: c.greenPale, color: c.green, fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>✏️ Éditer</button>
                      <button style={{ padding: '5px 12px', borderRadius: 7, border: `1px solid ${c.border}`, background: 'transparent', color: c.muted, fontSize: 11, cursor: 'pointer' }}>👁️ Voir</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Page editor modal */}
      {editPage && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={e => { if (e.target === e.currentTarget) setEditPage(null); }}>
          <div style={{ background: c.white, borderRadius: 20, padding: 32, width: 600, maxHeight: '80vh', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 17, fontWeight: 800, color: c.ink }}>Éditer : {editPage.name}</h3>
              <button onClick={() => setEditPage(null)} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: c.muted }}>✕</button>
            </div>
            <div style={{ flex: 1, marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 8 }}>Contenu (Markdown)</label>
              <textarea
                defaultValue={`# ${editPage.name}\n\nContenu de la page ${editPage.slug}...\n\nModifiez ce texte pour mettre à jour la page.`}
                style={{ width: '100%', height: 260, border: `1.5px solid ${c.border}`, borderRadius: 10, padding: '12px 14px', fontSize: 13, fontFamily: 'monospace', resize: 'vertical', outline: 'none', color: c.ink }}
              />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setEditPage(null)} style={{ flex: 1, background: 'transparent', border: `1px solid ${c.border}`, padding: '11px', borderRadius: 9, cursor: 'pointer', color: c.muted, fontFamily: "'DM Sans', sans-serif" }}>Annuler</button>
              <button onClick={() => setEditPage(null)} style={{ flex: 2, background: c.green, color: '#fff', border: 'none', padding: '11px', borderRadius: 9, fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>💾 Enregistrer les modifications</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
