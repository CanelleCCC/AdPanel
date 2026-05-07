// AdPanel — Explore Page (Listing)
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Tag, Stars, BtnSolid, BtnOutline, StatusBadge } from '../components/UI';

const c = {
  green: '#1A6B3A', greenPale: '#E8F5EE', orange: '#E8630A', orangePale: '#FFF3E8',
  gold: '#C49A00', ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
};

const panels = [
  { id: 1, name: 'Écran LED Sandaga', location: 'Douala', zone: 'Akwa', type: 'Écran LED', price: 280000, period: 'mois', size: '4m × 6m', lighting: true, rating: 4, reviews: 18, status: 'Disponible', gradient: `linear-gradient(135deg, ${c.green} 0%, #2A8F4F 100%)` },
  { id: 2, name: 'Panneau Bâche — Rond-point Deido', location: 'Douala', zone: 'Deido', type: 'Panneau bâche', price: 95000, period: 'quinzaine', size: '8m × 4m', lighting: false, rating: 4, reviews: 12, status: 'Réservé', gradient: `linear-gradient(135deg, #C49A00 0%, #1A6B3A 100%)` },
];

const panelTypes = ['Tous', 'Unipôle', 'Écran LED', 'Panneau bâche', 'Abribus', 'Totem'];
const cities = [ 'Dans la ville de Douala'];
const sortOptions = ['Pertinence', 'Prix croissant', 'Prix décroissant', 'Mieux notés', 'Nouveautés'];

export default function ExplorePage({ onNavigate }) {
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('Tous');
  const [selectedCity, setSelectedCity] = useState('Seulement Douala');
  const [sortBy, setSortBy] = useState('Pertinence');
  const [priceMax, setPriceMax] = useState(400000);
  const [view, setView] = useState('grid');
  const [lightingOnly, setLightingOnly] = useState(false);

  const filtered = panels.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.zone.toLowerCase().includes(search.toLowerCase());
    const matchType = selectedType === 'Tous' || p.type === selectedType;
    const matchCity = selectedCity === 'Seulement Douala' || p.location === selectedCity;
    const matchPrice = p.price <= priceMax;
    const matchLight = !lightingOnly || p.lighting;
    return matchSearch && matchType && matchCity && matchPrice && matchLight;
  }).sort((a, b) => {
    if (sortBy === 'Prix croissant') return a.price - b.price;
    if (sortBy === 'Prix décroissant') return b.price - a.price;
    if (sortBy === 'Mieux notés') return b.rating - a.rating;
    return 0;
  });

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: c.offwhite, minHeight: '100vh' }}>
      <Navbar activePage="/explorer" onNavigate={onNavigate} />

      {/* Search header */}
      <div style={{ background: c.ink, padding: '32px 40px' }}>
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 800, color: '#fff', marginBottom: 20 }}>
          Explorer les panneaux
        </h1>
        <div style={{
          background: 'rgba(255,255,255,0.08)', borderRadius: 12, padding: '12px 16px',
          display: 'flex', alignItems: 'center', gap: 12, maxWidth: 600,
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher par quartier, axe routier"
            style={{
              flex: 1, border: 'none', outline: 'none', background: 'transparent',
              fontSize: 14, color: '#fff', fontFamily: "'DM Sans', sans-serif",
            }}
          />
          {search && (
            <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontSize: 16 }}>✕</button>
          )}
        </div>

        {/* Type filters */}
        <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
          {panelTypes.map(type => (
            <button
              key={type} onClick={() => setSelectedType(type)}
              style={{
                padding: '7px 16px', borderRadius: 20, fontSize: 13, fontWeight: 500,
                border: `1.5px solid ${selectedType === type ? c.orange : 'rgba(255,255,255,0.2)'}`,
                background: selectedType === type ? c.orange : 'rgba(255,255,255,0.08)',
                color: '#fff', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                transition: 'all .2s',
              }}
            >{type}</button>
          ))}
        </div>
      </div>

      {/* Content area */}
      <div style={{ display: 'flex', gap: 0, padding: '0 40px 40px' }}>
        {/* Sidebar Filters */}
        <aside style={{
          width: 240, flexShrink: 0, paddingTop: 28, paddingRight: 24,
          position: 'sticky', top: 80, height: 'fit-content',
        }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink, marginBottom: 20 }}>Filtres</div>

          {/* City */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: c.muted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '.06em' }}>Ville</div>
            <select
              value={selectedCity} onChange={e => setSelectedCity(e.target.value)}
              style={{
                width: '100%', padding: '9px 12px', borderRadius: 8,
                border: `1.5px solid ${c.border}`, fontSize: 13, color: c.ink,
                background: c.white, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {cities.map(city => <option key={city}>{city}</option>)}
            </select>
          </div>

          {/* Price range */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: c.muted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '.06em' }}>Budget max/mois</div>
            <input
              type="range" min="20000" max="400000" step="10000"
              value={priceMax} onChange={e => setPriceMax(Number(e.target.value))}
              style={{ width: '100%', accentColor: c.green, marginBottom: 6 }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: c.muted }}>
              <span>20 000 XAF</span>
              <span style={{ color: c.green, fontWeight: 600 }}>{priceMax.toLocaleString()} XAF</span>
            </div>
          </div>

          {/* Eclairage */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
              <input
                type="checkbox" checked={lightingOnly} onChange={e => setLightingOnly(e.target.checked)}
                style={{ accentColor: c.green, width: 16, height: 16 }}
              />
              <span style={{ fontSize: 13, color: c.ink }}>Éclairé jour/nuit uniquement</span>
            </label>
          </div>

          {/* Sort */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: c.muted, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '.06em' }}>Trier par</div>
            {sortOptions.map(opt => (
              <div
                key={opt} onClick={() => setSortBy(opt)}
                style={{
                  padding: '7px 12px', borderRadius: 8, fontSize: 13,
                  cursor: 'pointer', marginBottom: 2,
                  background: sortBy === opt ? c.greenPale : 'transparent',
                  color: sortBy === opt ? c.green : c.muted,
                  fontWeight: sortBy === opt ? 600 : 400,
                  transition: 'all .2s',
                }}
              >{opt}</div>
            ))}
          </div>

          <button
            onClick={() => { setSelectedType('Tous'); setSelectedCity('Toutes les villes'); setSortBy('Pertinence'); setPriceMax(400000); setLightingOnly(false); }}
            style={{ width: '100%', padding: '9px', borderRadius: 8, border: `1.5px solid ${c.border}`, background: 'transparent', fontSize: 13, color: c.muted, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}
          >
            Réinitialiser les filtres
          </button>
        </aside>

        {/* Results */}
        <div style={{ flex: 1, paddingTop: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <span style={{ fontSize: 14, color: c.muted }}>
              <strong style={{ color: c.ink }}>{filtered.length}</strong> panneaux trouvés
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              {['grid', 'list'].map(v => (
                <button
                  key={v} onClick={() => setView(v)}
                  style={{
                    width: 36, height: 36, borderRadius: 8, border: `1.5px solid ${view === v ? c.green : c.border}`,
                    background: view === v ? c.greenPale : c.white, cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                  }}
                >
                  {v === 'grid' ? '⊞' : '☰'}
                </button>
              ))}
            </div>
          </div>

          {view === 'grid' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
              {filtered.map(panel => <ExploreCard key={panel.id} panel={panel} onNavigate={onNavigate} />)}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {filtered.map(panel => <ExploreListItem key={panel.id} panel={panel} onNavigate={onNavigate} />)}
            </div>
          )}

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>🔍</div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, color: c.ink, marginBottom: 8 }}>Aucun panneau trouvé</div>
              <div style={{ color: c.muted, fontSize: 14 }}>Essayez d'élargir vos critères de recherche</div>
            </div>
          )}
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function ExploreCard({ panel, onNavigate }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onNavigate('/panneau/' + panel.id)}
      style={{
        background: c.white, border: `1.5px solid ${hovered ? c.green : c.border}`,
        borderRadius: 16, overflow: 'hidden', cursor: 'pointer',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hovered ? '0 12px 32px rgba(26,107,58,.1)' : 'none', transition: 'all .2s',
      }}
    >
      <div style={{ height: 140, background: panel.gradient, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 80, height: 52, background: 'rgba(255,255,255,0.9)', borderRadius: 4, padding: 8 }}>
          {[100, 60, 80].map((w, i) => (
            <div key={i} style={{ height: 6, background: 'rgba(0,0,0,0.15)', borderRadius: 3, marginBottom: 3, width: `${w}%` }} />
          ))}
        </div>
        <div style={{ position: 'absolute', top: 12, right: 12 }}>
          <StatusBadge status={panel.status} />
        </div>
      </div>
      <div style={{ padding: 14 }}>
        <div style={{ fontSize: 11, color: c.muted, marginBottom: 4 }}>📍 {panel.location} · {panel.zone}</div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, color: c.ink, marginBottom: 8 }}>{panel.name}</div>
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 12 }}>
          <Tag variant="green">{panel.size}</Tag>
          <Tag variant="muted">{panel.type}</Tag>
          {panel.lighting && <Tag variant="orange">Éclairé</Tag>}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid ${c.border}`, paddingTop: 10 }}>
          <div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.green }}>{panel.price.toLocaleString()} XAF</span>
            <span style={{ fontSize: 11, color: c.muted }}> / {panel.period}</span>
          </div>
          <Stars rating={panel.rating} count={panel.reviews} />
        </div>
      </div>
    </div>
  );
}

function ExploreListItem({ panel, onNavigate }) {
  return (
    <div
      onClick={() => onNavigate('/panneau/' + panel.id)}
      style={{
        background: c.white, border: `1.5px solid ${c.border}`, borderRadius: 14,
        padding: '16px 20px', display: 'flex', gap: 20, alignItems: 'center',
        cursor: 'pointer', transition: 'all .2s',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = c.green; e.currentTarget.style.boxShadow = '0 4px 16px rgba(26,107,58,.08)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.boxShadow = 'none'; }}
    >
      <div style={{ width: 80, height: 60, background: panel.gradient, borderRadius: 10, flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, color: c.muted, marginBottom: 2 }}>📍 {panel.location} · {panel.zone}</div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink, marginBottom: 6 }}>{panel.name}</div>
        <div style={{ display: 'flex', gap: 6 }}>
          <Tag variant="green">{panel.size}</Tag>
          <Tag variant="muted">{panel.type}</Tag>
          {panel.lighting && <Tag variant="orange">Éclairé</Tag>}
        </div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, color: c.green }}>{panel.price.toLocaleString()} XAF</div>
        <div style={{ fontSize: 11, color: c.muted, marginBottom: 6 }}>/ {panel.period}</div>
        <Stars rating={panel.rating} count={panel.reviews} />
      </div>
      <div style={{ marginLeft: 8 }}>
        <StatusBadge status={panel.status} />
      </div>
    </div>
  );
}
