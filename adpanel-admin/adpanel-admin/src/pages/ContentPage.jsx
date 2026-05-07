// AdPanel Admin — Gestion du contenu (5.2)
import React, { useState } from 'react';
import { C, DarkCard, CardHeader, BtnAction, BtnPrimary, BtnGhost, Modal, DarkInput, Tag } from '../components/UI';

const flaggedPanels = [
  { id: 'PANl-882', name: 'Panneau Bâche — Carrefour Terminus', vendor: 'Régie Alpha', reason: 'Photos ne correspondent pas à la réalité', date: '12 Avr 2026', reports: 3 },
  { id: 'PANl-741', name: 'Unipôle — Axe Nsimalen', vendor: 'Display Yaoundé', reason: 'Prix affiché incorrect / trompeur', date: '11 Avr 2026', reports: 1 },
  { id: 'PANl-623', name: 'LED Screen — Bonanjo', vendor: 'Douala Médias', reason: 'Panneau indisponible malgré statut actif', date: '10 Avr 2026', reports: 5 },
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
  { name: 'Yaoundé', zones: ['Centre-ville', 'Bastos', 'Melen', 'Mvolyé', 'Nlongkak', 'Obili'], panels: 641 },
  { name: 'Douala', zones: ['Akwa', 'Bonanjo', 'Deido', 'Bali', 'New Bell'], panels: 489 },
  { name: 'Bafoussam', zones: ['Centre'], panels: 58 },
  { name: 'Garoua', zones: ['Centre'], panels: 34 },
  { name: 'Maroua', zones: ['Centre'], panels: 25 },
];

const flaggedReviews = [
  { id: 'REV-112', author: 'Utilisateur anonyme', content: 'Contenu suspect avec lien externe suspect...', panel: 'LED Screen Bonanjo', date: '12 Avr' },
  { id: 'REV-098', author: 'Pierre Fotso', content: 'Avis négatif potentiellement faux / concurrent...', panel: 'Unipôle Obili', date: '11 Avr' },
];

const staticPages = [
  { name: "Page d'accueil", slug: '/', lastEdit: '01 Avr 2026' },
  { name: 'Conditions Générales', slug: '/cgu', lastEdit: '15 Fév 2026' },
  { name: 'Politique de confidentialité', slug: '/privacy', lastEdit: '15 Fév 2026' },
  { name: 'Comment ça marche', slug: '/comment-ca-marche', lastEdit: '20 Mar 2026' },
  { name: "À propos d'AdPanel", slug: '/about', lastEdit: '10 Jan 2026' },
  { name: "Centre d'aide", slug: '/help', lastEdit: '05 Mar 2026' },
];

export default function ContentPage() {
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
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 4 }}>Gestion du contenu</h1>
        <p style={{ fontSize: 13, color: C.darkMuted }}>Modération des annonces, catégories, avis et pages statiques</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 0, borderBottom: `1px solid ${C.darkBorder}`, marginBottom: 24 }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            padding: '10px 20px', border: 'none', background: 'transparent',
            fontSize: 13, fontWeight: tab === t.key ? 700 : 400,
            color: tab === t.key ? '#fff' : C.darkMuted,
            borderBottom: `2px solid ${tab === t.key ? C.g600 : 'transparent'}`,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            marginBottom: -1, display: 'flex', alignItems: 'center', gap: 7,
          }}>
            {t.label}
            {t.badge && <div style={{ background: C.o500, color: '#fff', fontSize: 10, fontWeight: 800, padding: '1px 6px', borderRadius: 10 }}>{t.badge}</div>}
          </button>
        ))}
      </div>

      {/* PANNEAUX SIGNALÉS */}
      {tab === 'panels' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {flaggedPanels.map(p => (
            <DarkCard key={p.id} pad="18px 20px">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 5 }}>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: '#fff' }}>{p.name}</span>
                    <span style={{ background: C.r100bg, color: '#EF9A9A', fontSize: 11, fontWeight: 700, padding: '2px 9px', borderRadius: 10 }}>
                      🚩 {p.reports} signalement(s)
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: C.darkMuted }}>#{p.id} · Vendeur : {p.vendor} · {p.date}</div>
                </div>
              </div>
              <div style={{ background: C.y100bg, border: `1px solid ${C.y500}44`, borderRadius: 9, padding: '10px 14px', marginBottom: 14 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#F7C675' }}>Motif : </span>
                <span style={{ fontSize: 12, color: C.darkText }}>{p.reason}</span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <BtnAction variant="green">✓ Approuver</BtnAction>
                <BtnAction variant="orange">⏸ Suspendre l'annonce</BtnAction>
                <BtnAction variant="red">🗑️ Supprimer</BtnAction>
                <BtnAction variant="gray">💬 Contacter vendeur</BtnAction>
              </div>
            </DarkCard>
          ))}
        </div>
      )}

      {/* CATÉGORIES & VILLES */}
      {tab === 'categories' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
          {/* Types */}
          <DarkCard pad="20px 22px">
            <CardHeader title="Types de panneaux" />
            {panelTypes.map(type => (
              <div key={type.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${C.darkBorder}` }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: type.active ? C.g400 : C.darkMuted }} />
                  <span style={{ fontSize: 13, color: '#fff', fontWeight: 500 }}>{type.name}</span>
                  <span style={{ fontSize: 11, color: C.darkMuted }}>({type.count})</span>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <BtnAction variant="gray" style={{ padding: '4px 10px', fontSize: 11 }}>✏️</BtnAction>
                  <BtnAction variant={type.active ? 'orange' : 'green'} style={{ padding: '4px 10px', fontSize: 11 }}>
                    {type.active ? 'Désactiver' : 'Activer'}
                  </BtnAction>
                </div>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <input
                value={newType} onChange={e => setNewType(e.target.value)}
                placeholder="Nouveau type..."
                style={{ flex: 1, background: C.darkEl, border: `1px solid ${C.darkBorder2}`, borderRadius: 8, padding: '8px 12px', fontSize: 13, color: '#fff', outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
              />
              <BtnAction variant="green">+ Ajouter</BtnAction>
            </div>
          </DarkCard>

          {/* Villes */}
          <DarkCard pad="20px 22px">
            <CardHeader title="Villes & zones" />
            {cities.map(city => (
              <div key={city.name} style={{ padding: '10px 0', borderBottom: `1px solid ${C.darkBorder}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: editCity === city.name ? 8 : 0 }}>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: 13, color: '#fff' }}>{city.name}</span>
                    <span style={{ fontSize: 11, color: C.darkMuted, marginLeft: 8 }}>{city.panels} panneaux</span>
                  </div>
                  <BtnAction variant="gray" onClick={() => setEditCity(editCity === city.name ? null : city.name)} style={{ fontSize: 11, padding: '4px 10px' }}>
                    {editCity === city.name ? 'Fermer' : '✏️ Zones'}
                  </BtnAction>
                </div>
                {editCity === city.name && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                    {city.zones.map(z => (
                      <span key={z} style={{ background: C.g800bg, color: C.g300, fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 12, display: 'flex', gap: 6, alignItems: 'center' }}>
                        {z}
                        <span style={{ cursor: 'pointer', color: C.r500, fontSize: 12 }}>✕</span>
                      </span>
                    ))}
                    <span style={{ background: C.darkEl, color: C.darkMuted, fontSize: 11, padding: '3px 10px', borderRadius: 12, cursor: 'pointer', border: `1px dashed ${C.darkBorder2}` }}>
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
                style={{ flex: 1, background: C.darkEl, border: `1px solid ${C.darkBorder2}`, borderRadius: 8, padding: '8px 12px', fontSize: 13, color: '#fff', outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
              />
              <BtnAction variant="green">+ Ajouter</BtnAction>
            </div>
          </DarkCard>
        </div>
      )}

      {/* AVIS SIGNALÉS */}
      {tab === 'reviews' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {flaggedReviews.map(r => (
            <DarkCard key={r.id} pad="18px 20px">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: '#fff' }}>{r.author}</div>
                  <div style={{ fontSize: 12, color: C.darkMuted }}>Sur : {r.panel} · {r.date}</div>
                </div>
                <span style={{ background: C.r100bg, color: '#EF9A9A', fontSize: 11, fontWeight: 700, padding: '3px 9px', borderRadius: 10 }}>🚩 Signalé</span>
              </div>
              <div style={{ background: C.darkEl, borderRadius: 9, padding: '10px 14px', marginBottom: 14, fontSize: 13, color: C.darkMuted, fontStyle: 'italic' }}>
                "{r.content}"
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <BtnAction variant="green">✓ Garder l'avis</BtnAction>
                <BtnAction variant="red">🗑️ Supprimer</BtnAction>
                <BtnAction variant="gray">👁️ Voir le contexte</BtnAction>
              </div>
            </DarkCard>
          ))}
        </div>
      )}

      {/* PAGES STATIQUES */}
      {tab === 'pages' && (
        <DarkCard pad="0" style={{ overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: C.darkEl }}>
                {['Page', 'URL', 'Dernière modification', 'Actions'].map(h => (
                  <th key={h} style={{ padding: '11px 18px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: C.darkHint, textTransform: 'uppercase', letterSpacing: '.08em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {staticPages.map(page => (
                <tr key={page.slug} style={{ borderTop: `1px solid ${C.darkBorder}` }}
                  onMouseEnter={e => e.currentTarget.style.background = C.darkEl}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '13px 18px', fontSize: 13, fontWeight: 600, color: '#fff' }}>{page.name}</td>
                  <td style={{ padding: '13px 18px', fontSize: 12, color: C.darkMuted, fontFamily: 'monospace' }}>{page.slug}</td>
                  <td style={{ padding: '13px 18px', fontSize: 12, color: C.darkMuted }}>{page.lastEdit}</td>
                  <td style={{ padding: '13px 18px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <BtnAction variant="green" onClick={() => setEditPage(page)} style={{ fontSize: 11 }}>✏️ Éditer</BtnAction>
                      <BtnAction variant="gray" style={{ fontSize: 11 }}>👁️ Voir</BtnAction>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </DarkCard>
      )}

      {/* Page editor modal */}
      <Modal show={!!editPage} onClose={() => setEditPage(null)} title={`Éditer : ${editPage?.name}`} width={620}>
        {editPage && (
          <>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, fontWeight: 700, color: C.darkHint, display: 'block', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '.07em' }}>Contenu (Markdown)</label>
              <textarea
                defaultValue={`# ${editPage.name}\n\nContenu de la page ${editPage.slug}...\n\nModifiez ce texte pour mettre à jour la page.`}
                rows={10}
                style={{ width: '100%', background: C.darkEl, border: `1px solid ${C.darkBorder2}`, borderRadius: 10, padding: '12px 14px', fontSize: 13, fontFamily: 'monospace', resize: 'vertical', outline: 'none', color: '#fff' }}
              />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <BtnGhost onClick={() => setEditPage(null)} style={{ flex: 1 }}>Annuler</BtnGhost>
              <BtnPrimary onClick={() => setEditPage(null)} style={{ flex: 2 }}>💾 Enregistrer</BtnPrimary>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
