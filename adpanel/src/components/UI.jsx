// AdPanel — Shared UI Components
import React from 'react';

const c = {
  green: '#1A6B3A', greenLight: '#2A8F4F', greenPale: '#E8F5EE',
  orange: '#E8630A', orangeLight: '#F7820F', orangePale: '#FFF3E8',
  gold: '#C49A00', goldPale: '#FFF9E0',
  ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
};

export const BtnSolid = ({ children, onClick, style = {}, fullWidth = false }) => (
  <button onClick={onClick} style={{
    background: c.orange, color: '#fff', border: 'none',
    padding: '11px 24px', borderRadius: 8, fontSize: 14, fontWeight: 600,
    fontFamily: "'DM Sans', sans-serif", transition: 'background .2s, transform .1s',
    width: fullWidth ? '100%' : 'auto', ...style,
  }}
    onMouseEnter={e => e.target.style.background = c.orangeLight}
    onMouseLeave={e => e.target.style.background = c.orange}
    onMouseDown={e => e.target.style.transform = 'scale(0.98)'}
    onMouseUp={e => e.target.style.transform = 'scale(1)'}
  >
    {children}
  </button>
);

export const BtnOutline = ({ children, onClick, style = {}, color = c.green }) => (
  <button onClick={onClick} style={{
    background: 'transparent', color,
    border: `1.5px solid ${color}`,
    padding: '10px 22px', borderRadius: 8, fontSize: 14, fontWeight: 500,
    fontFamily: "'DM Sans', sans-serif", transition: 'all .2s', ...style,
  }}
    onMouseEnter={e => { e.target.style.background = c.greenPale; }}
    onMouseLeave={e => { e.target.style.background = 'transparent'; }}
  >
    {children}
  </button>
);

export const Tag = ({ children, variant = 'green' }) => {
  const variants = {
    green: { background: c.greenPale, color: c.green },
    orange: { background: c.orangePale, color: c.orange },
    gold: { background: c.goldPale, color: c.gold },
    muted: { background: '#EEF2F0', color: c.muted },
  };
  return (
    <span style={{
      ...variants[variant],
      fontSize: 11, padding: '3px 10px', borderRadius: 12,
      fontWeight: 600, display: 'inline-block',
    }}>
      {children}
    </span>
  );
};

export const SectionTag = ({ children }) => (
  <p style={{
    fontSize: 12, fontWeight: 700, color: c.orange,
    textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10,
    fontFamily: "'DM Sans', sans-serif",
  }}>
    {children}
  </p>
);

export const SectionTitle = ({ children, light = false, style = {} }) => (
  <h2 style={{
    fontSize: 30, fontWeight: 800, color: light ? '#fff' : c.ink,
    lineHeight: 1.15, fontFamily: "'Syne', sans-serif", ...style,
  }}>
    {children}
  </h2>
);

export const Stars = ({ rating = 5, count }) => {
  const full = Math.floor(rating);
  const stars = Array.from({ length: 5 }, (_, i) => i < full ? '★' : '☆');
  return (
    <span style={{ fontSize: 13 }}>
      <span style={{ color: c.gold }}>{stars.join('')}</span>
      {count && <span style={{ color: c.muted, fontSize: 12, marginLeft: 4 }}>({count})</span>}
    </span>
  );
};

export const StatusBadge = ({ status }) => {
  const map = {
    'Confirmée': { bg: '#E8F5EE', color: '#1A6B3A' },
    'En attente': { bg: '#FFF3E8', color: '#E8630A' },
    'En diffusion': { bg: '#E8F5EE', color: '#1A6B3A' },
    'Terminée': { bg: '#EEF2F0', color: '#5A6B5E' },
    'Annulée': { bg: '#FEECEC', color: '#C0392B' },
    'Disponible': { bg: '#E8F5EE', color: '#1A6B3A' },
    'Réservé': { bg: '#FFF3E8', color: '#E8630A' },
    'Inactif': { bg: '#EEF2F0', color: '#5A6B5E' },
  };
  const s = map[status] || map['En attente'];
  return (
    <span style={{
      background: s.bg, color: s.color,
      fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 20,
    }}>
      {status}
    </span>
  );
};

export const Card = ({ children, style = {}, hover = true }) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff', border: `1.5px solid ${hovered ? '#1A6B3A' : '#D4E0D8'}`,
        borderRadius: 16, overflow: 'hidden',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hovered ? '0 12px 32px rgba(26,107,58,.1)' : 'none',
        transition: 'all .2s', ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Input = ({ label, placeholder, type = 'text', value, onChange, icon, style = {} }) => (
  <div style={{ marginBottom: 16, ...style }}>
    {label && <label style={{ fontSize: 13, fontWeight: 500, color: '#5A6B5E', display: 'block', marginBottom: 6 }}>{label}</label>}
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      border: '1.5px solid #D4E0D8', borderRadius: 8, padding: '10px 14px',
      background: '#fff', transition: 'border-color .2s',
    }}>
      {icon && <span style={{ fontSize: 15 }}>{icon}</span>}
      <input
        type={type} placeholder={placeholder} value={value} onChange={onChange}
        style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, color: '#0F1A12', background: 'transparent' }}
      />
    </div>
  </div>
);

export const LocationPin = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 21s-8-6.5-8-12a8 8 0 1 1 16 0c0 5.5-8 12-8 12z" />
    <circle cx="12" cy="9" r="3" />
  </svg>
);

export const SearchIcon = ({ size = 16, color = '#5A6B5E' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

export const LogoMark = ({ size = 36 }) => (
  <div style={{
    width: size, height: size, background: '#1A6B3A', borderRadius: 8,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="white">
      <rect x="2" y="3" width="20" height="13" rx="2" />
      <rect x="10" y="16" width="4" height="5" />
      <rect x="6" y="21" width="12" height="2" rx="1" />
    </svg>
  </div>
);
