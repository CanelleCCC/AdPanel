// AdPanel — Footer
import React from 'react';

const footerLinks = [
  { label: 'À propos', href: '/about' },
  { label: 'CGU', href: '/cgu' },
  { label: 'Confidentialité', href: '/privacy' },
  { label: 'Contact', href: '/contact' },
  { label: 'Blog', href: '/blog' },
];

export default function Footer({ onNavigate }) {
  return (
    <footer style={{
      background: '#0F1A12', color: 'rgba(255,255,255,0.8)',
      padding: '48px 40px 32px',
    }}>
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 2fr 1fr',
        gap: 40, alignItems: 'start', marginBottom: 40,
      }}>
        {/* Brand */}
        <div>
          <div style={{
            fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: '#fff',
            marginBottom: 8,
          }}>
            Ad<span style={{ color: '#E8630A' }}>Panel</span>
          </div>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, maxWidth: 220 }}>
            La première marketplace de l'affichage publicitaire au Cameroun.
          </p>
          <div style={{ display: 'flex', gap: 4, alignItems: 'center', marginTop: 16 }}>
            {['#007A5E', '#CE1126', '#FCD116'].map((col, i) => (
              <div key={i} style={{ width: 14, height: 20, background: col, borderRadius: 2 }} />
            ))}
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginLeft: 8 }}>Made in Cameroon</span>
          </div>
        </div>

        {/* Links grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 16, fontFamily: "'Syne', sans-serif" }}>Plateforme</div>
            {['Explorer les panneaux', 'Comment ça marche', 'Tarifs', 'Témoignages'].map(l => (
              <div key={l} style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginBottom: 10, cursor: 'pointer' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}
              >{l}</div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 16, fontFamily: "'Syne', sans-serif" }}>Vendeurs</div>
            {['Publier un panneau', 'Tableau de bord', 'Facturation', 'Devenir vendeur vérifié'].map(l => (
              <div key={l} style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginBottom: 10, cursor: 'pointer' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}
              >{l}</div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 16, fontFamily: "'Syne', sans-serif" }}>Support</div>
            {['Centre d\'aide', 'Contacter l\'équipe', 'Signaler un problème', 'CGU & Confidentialité'].map(l => (
              <div key={l} style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginBottom: 10, cursor: 'pointer' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}
              >{l}</div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 16, fontFamily: "'Syne', sans-serif" }}>Contact</div>
          {[
            { icon: '📍', text: 'Yaoundé, Cameroun' },
            { icon: '📞', text: '+237 6XX XXX XXX' },
            { icon: '✉️', text: 'contact@adpanel.cm' },
          ].map(item => (
            <div key={item.text} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 12 }}>
              <span style={{ fontSize: 14 }}>{item.icon}</span>
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.1)',
        paddingTop: 24,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 12,
      }}>
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>© 2026 AdPanel · Tous droits réservés</span>
        <div style={{ display: 'flex', gap: 24 }}>
          {footerLinks.map(l => (
            <span
              key={l.href}
              onClick={() => onNavigate && onNavigate(l.href)}
              style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', cursor: 'pointer', transition: 'color .2s' }}
              onMouseEnter={e => e.target.style.color = '#fff'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}
            >
              {l.label}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
