// AdPanel — Landing Page (Homepage)
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BtnSolid, BtnOutline, Tag, SectionTag, SectionTitle, Stars, Card } from '../components/UI';

const c = {
  green: '#1A6B3A', greenLight: '#2A8F4F', greenPale: '#E8F5EE',
  orange: '#E8630A', orangeLight: '#F7820F', orangePale: '#FFF3E8',
  gold: '#C49A00', goldPale: '#FFF9E0',
  ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
};

const panelTypes = [
  { icon: '🏗️', name: 'Unipôle', count: 312, bg: c.greenPale },
  { icon: '📺', name: 'Écran LED', count: 87, bg: c.orangePale },
  { icon: '🎯', name: 'Panneau bâche', count: 520, bg: c.goldPale },
  { icon: '🛑', name: 'Abribus', count: 145, bg: c.greenPale },
  { icon: '🗼', name: 'Totem', count: 176, bg: c.orangePale },
];

const steps = [
  { num: '01', icon: '🔍', title: 'Recherchez', desc: 'Entrez votre ville, quartier ou axe routier. Filtrez par type, format et budget.' },
  { num: '02', icon: '📅', title: 'Choisissez', desc: 'Consultez la fiche complète, le calendrier et demandez un devis instantané.' },
  { num: '03', icon: '💳', title: 'Payez', desc: 'Mobile Money (MTN, Orange), carte bancaire ou virement. Paiement 100% sécurisé.' },
  { num: '04', icon: '📡', title: 'Diffusez', desc: 'Uploadez votre visuel. Suivez en temps réel le statut de votre campagne.' },
];

const featuredPanels = [
  {
    id: 1, name: 'Grand panneau bâche — Carrefour Bassong', location: 'Douala · Carrefour Bassong',
    price: '120 000', period: 'mois', tags: ['6m × 10m', 'Éclairé nuit'], rating: 5, reviews: 24,
    gradient: `linear-gradient(135deg, ${c.gold} 0%, ${c.orange} 100%)`,
  },
  {
    id: 2, name: 'Écran LED — Face au marché Sandaga', location: 'Douala · Akwa Business Center',
    price: '280 000', period: 'mois', tags: ['4m × 6m', 'LED Full HD'], rating: 4, reviews: 18,
    gradient: `linear-gradient(135deg, ${c.green} 0%, ${c.greenLight} 100%)`,
  },
  
];

const testimonials = [
  { name: 'Ngueuka Ludivine', role: 'Directeur Marketing, Brasseries du Cameroun', rating: 5, text: 'AdPanel a révolutionné notre façon d\'acheter de l\'espace publicitaire. En 5 minutes, j\'avais réservé 3 panneaux à Douala.' },
  { name: 'Fatima Oumarou', role: 'Gérante, Boutique Mode Yaoundé', rating: 5, text: 'Idéal pour les petites entreprises. J\'ai pu tester l\'affichage avec un budget modeste. Le résultat était au rendez-vous.' },
  { name: 'Pierre Atangana', role: 'PDG, Régie Cam Affichage', rating: 5, text: 'Depuis qu\'on est sur AdPanel, notre taux de remplissage est passé de 60% à 92%. La plateforme est excellente.' },
];

export default function LandingPage({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <Navbar onNavigate={onNavigate} />

      {/* HERO */}
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 540, overflow: 'hidden' }}>
        {/* Left */}
        <div style={{
          padding: '64px 48px 64px 40px', display: 'flex', flexDirection: 'column',
          justifyContent: 'center', gap: 24, background: c.offwhite,
        }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: c.greenPale, border: `1px solid #A5D4B8`,
            color: c.green, padding: '6px 14px', borderRadius: 20, fontSize: 13,
            fontWeight: 500, width: 'fit-content',
          }}>
            <div className="pulse" style={{ width: 7, height: 7, background: c.green, borderRadius: '50%' }} />
            Disponible à Douala
          </div>

          {/* Title */}
          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontSize: 46, fontWeight: 800,
            lineHeight: 1.08, color: c.ink,
          }}>
            Réservez votre<br />
            <span style={{ color: c.orange }}>panneau pub</span><br />
            en <span style={{ color: c.green }}>3 minutes</span>
          </h1>

          <p style={{ fontSize: 16, color: c.muted, lineHeight: 1.65, maxWidth: 440 }}>
            AdPanel connecte annonceurs et régies publicitaires. Trouvez, comparez et réservez
            le meilleur espace d'affichage en bord de route, centre commercial ou abribus.
          </p>

          {/* Search bar */}
          <div style={{
            background: c.white, border: `1.5px solid ${c.border}`, borderRadius: 12,
            padding: '6px 6px 6px 16px', display: 'flex', alignItems: 'center', gap: 8,
            maxWidth: 480, boxShadow: '0 2px 12px rgba(0,0,0,.06)',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c.muted} strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              placeholder="Quartier, axe routier"
              style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, color: c.ink, background: 'transparent' }}
              onKeyDown={e => e.key === 'Enter' && onNavigate('/explorer?q=' + searchQuery)}
            />
            <button
              onClick={() => onNavigate('/explorer?q=' + searchQuery)}
              style={{
                background: c.green, color: '#fff', border: 'none', padding: '10px 20px',
                borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Rechercher
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 32, marginTop: 8 }}>
            {[
              { num: '1 240+', label: 'Panneaux disponibles' },
              { num: '340+', label: 'Annonceurs actifs' },
              { num: '98%', label: 'Satisfaction clients' },
            ].map(s => (
              <div key={s.num} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 700, color: c.ink }}>{s.num}</span>
                <span style={{ fontSize: 12, color: c.muted }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Map visual */}
        <div style={{ position: 'relative', background: c.green, overflow: 'hidden', minHeight: 460 }}>
          {/* Grid pattern */}
          <svg style={{ position: 'absolute', inset: 0, opacity: 0.12, width: '100%', height: '100%' }}>
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Floating cards */}
          <div style={{ position: 'relative', zIndex: 2, padding: 32, display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'center', height: '100%' }}>
            {/* Card 1 */}
            {/* <div style={{
              background: 'rgba(255,255,255,0.96)', borderRadius: 14, padding: '16px 18px',
              width: 260, boxShadow: '0 8px 24px rgba(0,0,0,.18)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div style={{ width: 38, height: 38, background: c.orangePale, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  📺
                </div>
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 700, color: c.ink }}>Carrefour Warda — Unipôle</div>
                  <div style={{ fontSize: 12, color: c.muted, display: 'flex', alignItems: 'center', gap: 4 }}>
                    📍 Douala, Feu rouge Bessengue
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                <Tag variant="green">4m × 8m</Tag>
                <Tag variant="orange">LED éclairé</Tag>
                <Tag variant="green">Disponible</Tag>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: `1px solid ${c.border}` }}>
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, color: c.ink }}>180 000 XAF</div>
                  <div style={{ fontSize: 11, color: c.muted }}>par mois</div>
                </div>
                <button
                  onClick={() => onNavigate('/panneau/1')}
                  style={{ background: c.orange, color: '#fff', border: 'none', padding: '7px 16px', borderRadius: 7, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}
                >
                  Réserver
                </button>
              </div>
            </div> */}

            {/* Card 2 */}
            <div style={{
              background: 'rgba(255,255,255,0.92)', borderRadius: 12, padding: '14px 16px',
              width: 220, alignSelf: 'flex-end', marginRight: 16,
            }}>
              <div style={{ fontSize: 11, color: c.muted, marginBottom: 6 }}>📍 Douala, Akwa</div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 700, color: c.ink }}>Panneau Bâche — Rond-point Deido</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, alignItems: 'center' }}>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.green }}>95 000 XAF</span>
                <Tag variant="orange">Quinzaine</Tag>
              </div>
            </div>
          </div>

          {/* Map pins */}
          {[
            { top: '22%', left: '28%', color: c.orange },
            { top: '58%', left: '62%', color: c.orange },
            { top: '38%', left: '72%', color: c.gold },
          ].map((pin, i) => (
            <div key={i} style={{
              position: 'absolute', top: pin.top, left: pin.left,
              width: 22, height: 22, background: pin.color,
              borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)',
              border: '3px solid white', zIndex: 3,
            }}>
              <div style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%,-50%) rotate(45deg)',
                width: 8, height: 8, background: 'white', borderRadius: '50%',
              }} />
            </div>
          ))}
          {[{ text: 'Yaoundé', top: '40%', left: '20%' }, { text: 'Douala', top: '60%', left: '55%' }].map(l => (
            <div key={l.text} style={{
              position: 'absolute', top: l.top, left: l.left, zIndex: 4,
              background: 'rgba(255,255,255,0.9)', fontSize: 11, fontWeight: 600,
              color: c.ink, padding: '3px 9px', borderRadius: 10,
            }}>{l.text}</div>
          ))}
        </div>
      </section>

      {/* PANEL TYPES */}
      <section style={{ padding: '56px 40px', background: c.white }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <SectionTag>Catégories</SectionTag>
          <SectionTitle>Tous les types de supports</SectionTitle>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
          {panelTypes.map(type => (
            <TypeCard key={type.name} {...type} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: '56px 40px', background: c.ink }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <SectionTag>Processus</SectionTag>
          <SectionTitle light>Réservez en 4 étapes</SectionTitle>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
          {steps.map((step, i) => (
            <div key={step.num} style={{
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 16, padding: '24px 20px', position: 'relative',
            }}>
              <div style={{
                fontFamily: "'Syne', sans-serif", fontSize: 38, fontWeight: 800,
                color: 'rgba(255,255,255,0.12)', lineHeight: 1, marginBottom: 12,
              }}>{step.num}</div>
              <div style={{ fontSize: 26, marginBottom: 12 }}>{step.icon}</div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: '#fff', marginBottom: 8 }}>{step.title}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{step.desc}</div>
              {i < 3 && (
                <div style={{
                  position: 'absolute', right: -14, top: '50%', transform: 'translateY(-50%)',
                  color: c.orange, fontSize: 20, zIndex: 10,
                }}>→</div>
              )}
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <BtnSolid onClick={() => onNavigate('/explorer')}>Explorer les panneaux →</BtnSolid>
        </div>
      </section>

      {/* FEATURED PANELS */}
      <section style={{ padding: '56px 40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
          <div>
            <SectionTag>À la une</SectionTag>
            <SectionTitle>Panneaux en vedette</SectionTitle>
          </div>
          <BtnOutline onClick={() => onNavigate('/explorer')}>Voir tout →</BtnOutline>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {featuredPanels.map(panel => (
            <PanelCard key={panel.id} panel={panel} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      {/* PAYMENT */}
      <section style={{ padding: '48px 40px', background: c.offwhite, borderTop: `1px solid ${c.border}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 48, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <SectionTag>Paiement local</SectionTag>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 28, fontWeight: 800, marginBottom: 12, color: c.ink }}>
              Payez avec votre<br />moyen préféré
            </h2>
            <p style={{ color: c.muted, fontSize: 14, maxWidth: 400, lineHeight: 1.7, marginBottom: 24 }}>
              AdPanel accepte tous les modes de paiement populaires au Cameroun.
              Aucun compte bancaire requis pour commencer.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {[
                { label: 'MTN MoMo', color: '#FFCC00' },
                { label: 'Orange Money', color: '#FF6600' },
                { label: 'Visa / Mastercard', color: '#1A1F71' },
                { label: 'Virement bancaire', color: c.green },
              ].map(m => (
                <div key={m.label} style={{
                  border: `1.5px solid ${c.border}`, background: c.white, borderRadius: 10,
                  padding: '9px 16px', fontSize: 13, fontWeight: 600, color: c.ink,
                  display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: m.color }} />
                  {m.label}
                </div>
              ))}
            </div>
          </div>

          {/* Payment form mockup */}
          <div style={{
            background: c.white, borderRadius: 16, border: `1.5px solid ${c.border}`,
            padding: '24px', minWidth: 280, maxWidth: 320,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: c.ink }}>Paiement sécurisé</div>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={c.green} strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
            <div style={{ fontSize: 12, color: c.muted, marginBottom: 8 }}>Réservation — Panneau Obili (1 mois)</div>
            {[
              { icon: '📱', text: '6XX XXX XXX', sub: 'MTN MoMo' },
              { icon: '💰', text: 'Montant total TTC', sub: '139 200 XAF', subStyle: { color: c.green, fontWeight: 700 } },
            ].map((row, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: c.offwhite, border: `1px solid ${c.border}`,
                borderRadius: 8, padding: '10px 14px', marginBottom: 10, fontSize: 14, color: c.ink,
              }}>
                <span>{row.icon}</span>
                <span style={{ flex: 1 }}>{row.text}</span>
                {row.sub && <span style={{ fontSize: 12, color: c.muted, ...row.subStyle }}>{row.sub}</span>}
              </div>
            ))}
            <button style={{
              width: '100%', background: c.green, color: '#fff', border: 'none',
              padding: 13, borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif", marginTop: 4,
            }}>
              Confirmer et payer →
            </button>
            <div style={{ textAlign: 'center', marginTop: 10, fontSize: 11, color: c.muted }}>
              🔒 Paiement chiffré SSL · Facture PDF automatique
            </div>
          </div>
        </div>
      </section>

      {/* VENDOR SECTION */}
      <section style={{ padding: '56px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          <div>
            <SectionTag>Pour les régies</SectionTag>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, lineHeight: 1.2, marginBottom: 16, color: c.ink }}>
              Gérez vos panneaux,<br />maximisez vos <span style={{ color: c.orange }}>revenus</span>
            </h2>
            <p style={{ color: c.muted, lineHeight: 1.7, marginBottom: 24, fontSize: 15 }}>
              AdPanel donne aux régies et propriétaires un tableau de bord puissant pour
              gérer leurs espaces, suivre les réservations et encaisser automatiquement.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 28 }}>
              {[
                { icon: '📊', title: 'Tableau de bord temps réel', desc: 'KPIs, taux de remplissage, CA mensuel en un coup d\'œil.' },
                { icon: '💰', title: 'Reversement automatique', desc: 'Votre part nette versée sous 72h via Mobile Money ou virement.' },
                { icon: '✅', title: 'Validation des visuels', desc: 'Acceptez ou refusez les créations publicitaires de vos clients.' },
              ].map(perk => (
                <div key={perk.title} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                  <div style={{
                    width: 36, height: 36, background: c.greenPale, borderRadius: 8,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 16, flexShrink: 0,
                  }}>{perk.icon}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: c.ink, marginBottom: 2 }}>{perk.title}</div>
                    <div style={{ fontSize: 13, color: c.muted }}>{perk.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <BtnSolid onClick={() => onNavigate('/register-vendeur')}>Devenir vendeur →</BtnSolid>
          </div>

          {/* Dashboard preview */}
          <DashboardPreview />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: '56px 40px', background: c.offwhite }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <SectionTag>Témoignages</SectionTag>
          <SectionTitle>Ils font confiance à AdPanel</SectionTitle>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {testimonials.map(t => (
            <div key={t.name} style={{
              background: c.white, border: `1.5px solid ${c.border}`, borderRadius: 16, padding: '24px',
            }}>
              <Stars rating={t.rating} />
              <p style={{ fontSize: 14, color: c.muted, lineHeight: 1.7, margin: '14px 0', fontStyle: 'italic' }}>
                "{t.text}"
              </p>
              <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 38, height: 38, background: c.greenPale, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: c.green,
                }}>
                  {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: c.ink }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: c.muted }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section style={{
        padding: '64px 40px', textAlign: 'center',
        background: `linear-gradient(135deg, ${c.green} 0%, ${c.greenLight} 100%)`,
      }}>
        <h2 style={{
          fontFamily: "'Syne', sans-serif", fontSize: 36, fontWeight: 800,
          color: '#fff', marginBottom: 16,
        }}>
          Prêt à lancer votre campagne ?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
          Rejoignez des centaines d'annonceurs qui utilisent AdPanel pour promouvoir leur marque au Cameroun.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
          <button
            onClick={() => onNavigate('/explorer')}
            style={{
              background: '#fff', color: c.green, border: 'none',
              padding: '14px 32px', borderRadius: 10, fontSize: 15, fontWeight: 700,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Explorer les panneaux
          </button>
          <button
            onClick={() => onNavigate('/register-vendeur')}
            style={{
              background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.6)',
              padding: '14px 32px', borderRadius: 10, fontSize: 15, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Publier un panneau
          </button>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function TypeCard({ icon, name, count, bg, onNavigate }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onNavigate('/explorer?type=' + name)}
      style={{
        border: `1.5px solid ${hovered ? '#1A6B3A' : '#D4E0D8'}`,
        borderRadius: 14, padding: '20px 16px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        cursor: 'pointer', textAlign: 'center',
        background: hovered ? '#E8F5EE' : '#fff',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        transition: 'all .2s',
      }}
    >
      <div style={{ width: 52, height: 52, background: bg, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{icon}</div>
      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 13, fontWeight: 700, color: '#0F1A12' }}>{name}</div>
      <div style={{ fontSize: 12, color: '#5A6B5E' }}>{count} disponibles</div>
    </div>
  );
}

function PanelCard({ panel, onNavigate }) {
  const [hovered, setHovered] = useState(false);
  const c = { green: '#1A6B3A', orange: '#E8630A', border: '#D4E0D8', muted: '#5A6B5E', ink: '#0F1A12' };
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onNavigate('/panneau/' + panel.id)}
      style={{
        border: `1.5px solid ${hovered ? c.green : c.border}`, borderRadius: 16, overflow: 'hidden',
        cursor: 'pointer', transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hovered ? '0 12px 32px rgba(26,107,58,.1)' : 'none', transition: 'all .2s',
      }}
    >
      <div style={{ height: 160, background: panel.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 100, height: 64, background: 'rgba(255,255,255,0.9)', borderRadius: 4, padding: 10 }}>
          {[100, 60, 80].map((w, i) => (
            <div key={i} style={{ height: 8, background: 'rgba(0,0,0,0.15)', borderRadius: 4, marginBottom: 4, width: `${w}%` }} />
          ))}
        </div>
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ fontSize: 12, color: c.muted, display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
          📍 {panel.location}
        </div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink, marginBottom: 10 }}>{panel.name}</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
          {panel.tags.map(t => <Tag key={t} variant={t.includes('LED') || t.includes('Éclairé') ? 'orange' : 'green'}>{t}</Tag>)}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: `1px solid ${c.border}`, paddingTop: 12 }}>
          <div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 17, fontWeight: 700, color: c.green }}>{panel.price} XAF</span>
            <span style={{ fontSize: 11, color: c.muted, marginLeft: 4 }}>/ {panel.period}</span>
          </div>
          <Stars rating={panel.rating} count={panel.reviews} />
        </div>
      </div>
    </div>
  );
}

function DashboardPreview() {
  const c = { green: '#1A6B3A', orange: '#E8630A', border: '#D4E0D8', muted: '#5A6B5E', ink: '#0F1A12', offwhite: '#F7FAF8' };
  const bars = [45, 60, 85, 70, 50];
  return (
    <div style={{ background: c.offwhite, border: `1.5px solid ${c.border}`, borderRadius: 16, padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: c.ink }}>Mon tableau de bord</div>
        <div style={{ fontSize: 12, color: c.muted, background: '#fff', border: `1px solid ${c.border}`, padding: '4px 12px', borderRadius: 6 }}>Avril 2026</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 16 }}>
        {[
          { val: '12', label: 'Panneaux actifs', trend: '↑ +2 ce mois' },
          { val: '87%', label: 'Taux remplissage', trend: '↑ +5%' },
          { val: '1,2M', label: 'CA XAF (mois)', trend: '↑ +18%' },
        ].map(k => (
          <div key={k.label} style={{ background: '#fff', border: `1px solid ${c.border}`, borderRadius: 10, padding: 12 }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, color: c.ink }}>{k.val}</div>
            <div style={{ fontSize: 11, color: c.muted, marginTop: 2 }}>{k.label}</div>
            <div style={{ fontSize: 11, color: c.green, marginTop: 4 }}>{k.trend}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 12, color: c.muted, marginBottom: 8 }}>Réservations par semaine</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80, marginBottom: 16 }}>
        {bars.map((h, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: '100%', height: `${h}%`, background: i === 2 ? c.orange : c.green, borderRadius: '4px 4px 0 0' }} />
            <div style={{ fontSize: 10, color: c.muted }}>S{i + 1}</div>
          </div>
        ))}
      </div>
      {[
        { label: 'Panneau Obili', status: 'Confirmée' },
        { label: 'LED Akwa', status: 'En attente' },
        { label: 'Totem Bvd 20 mai', status: 'En diffusion' },
      ].map(r => (
        <div key={r.label} style={{
          display: 'flex', justifyContent: 'space-between', fontSize: 12,
          padding: '7px 0', borderBottom: `1px solid ${c.border}`,
        }}>
          <span style={{ color: c.ink }}>{r.label}</span>
          <span style={{ color: r.status === 'En attente' ? c.orange : c.green, fontWeight: 600 }}>{r.status}</span>
        </div>
      ))}
    </div>
  );
}
