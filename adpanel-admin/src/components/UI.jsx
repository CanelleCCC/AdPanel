// AdPanel Admin — Shared UI Components (dark theme)
import React, { useState } from 'react';

export const C = {
  g600: '#1A6B3A', g500: '#2A8F4F', g400: '#3DAD64',
  g300: '#6ECC8A', g200: '#A5DFB8', g100: '#D4F0DE',
  g900bg: '#0F4220', g800bg: '#162019',
  o500: '#E8630A', o400: '#F7820F', o100bg: '#2A1400',
  r500: '#C0392B', r100bg: '#2A0808',
  y500: '#C49A00', y100bg: '#2A1E00',
  b500: '#185FA5', b100bg: '#0C2A40',
  dark: '#0A1208', darkSide: '#0D1710', darkCard: '#111D14',
  darkEl: '#162019', darkBorder: 'rgba(255,255,255,0.07)',
  darkBorder2: 'rgba(255,255,255,0.12)',
  darkText: 'rgba(255,255,255,0.9)', darkMuted: 'rgba(255,255,255,0.45)',
  darkHint: 'rgba(255,255,255,0.22)',
  white: '#FFFFFF', offwhite: '#F7FAF8',
  lightBorder: '#D4E0D8', lightMuted: '#5A6B5E', lightInk: '#0F1A12',
};

export function StatusBadge({ status }) {
  const map = {
    active:      { bg: C.g900bg, color: C.g300, label: '● Actif' },
    pending:     { bg: C.y100bg, color: '#F7C675', label: '◔ En attente' },
    suspended:   { bg: C.o100bg, color: C.o400, label: '⏸ Suspendu' },
    banned:      { bg: C.r100bg, color: '#EF9A9A', label: '✕ Banni' },
    open:        { bg: C.o100bg, color: C.o400, label: '● Ouvert' },
    resolved:    { bg: C.g900bg, color: C.g300, label: '✓ Résolu' },
    Disponible:  { bg: C.g900bg, color: C.g300, label: 'Disponible' },
    Réservé:     { bg: C.o100bg, color: C.o400, label: 'Réservé' },
    'En diffusion': { bg: C.b100bg, color: '#64B5F6', label: 'En diffusion' },
    Terminée:    { bg: '#1C1C1C', color: '#888', label: 'Terminée' },
    'Confirmée': { bg: C.g900bg, color: C.g300, label: '✓ Confirmée' },
    'En attente':{ bg: C.o100bg, color: C.o400, label: '◔ En attente' },
  };
  const s = map[status] || { bg: '#1C1C1C', color: '#888', label: status };
  return <span style={{ background: s.bg, color: s.color, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 12, whiteSpace: 'nowrap' }}>{s.label}</span>;
}

export function PriorityBadge({ priority }) {
  const map = {
    high:   { bg: C.r100bg, color: '#EF9A9A', label: '🔴 Urgent' },
    medium: { bg: C.o100bg, color: C.o400, label: '🟠 Modéré' },
    low:    { bg: C.g900bg, color: C.g300, label: '🟢 Faible' },
  };
  const s = map[priority] || map.low;
  return <span style={{ background: s.bg, color: s.color, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 12 }}>{s.label}</span>;
}

export function Tag({ children, color = 'green' }) {
  const v = { green: { bg: C.g900bg, color: C.g300 }, orange: { bg: C.o100bg, color: C.o400 }, blue: { bg: C.b100bg, color: '#64B5F6' }, gray: { bg: C.darkEl, color: C.darkMuted } };
  const s = v[color] || v.gray;
  return <span style={{ ...s, fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 12 }}>{children}</span>;
}

export function BtnPrimary({ children, onClick, style = {}, disabled = false, fullWidth = false }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      background: disabled ? C.g800bg : C.g600, color: disabled ? C.darkMuted : '#fff', border: 'none',
      padding: '11px 24px', borderRadius: 9, fontSize: 13, fontWeight: 700,
      cursor: disabled ? 'not-allowed' : 'pointer', transition: 'background .15s',
      width: fullWidth ? '100%' : 'auto', fontFamily: "'DM Sans', sans-serif", ...style,
    }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.background = C.g500; }}
      onMouseLeave={e => { if (!disabled) e.currentTarget.style.background = C.g600; }}
    >{children}</button>
  );
}

export function BtnGhost({ children, onClick, style = {}, danger = false }) {
  return (
    <button onClick={onClick} style={{
      background: 'transparent', color: danger ? '#EF9A9A' : C.darkMuted,
      border: `1px solid ${danger ? '#4A1515' : C.darkBorder2}`,
      padding: '9px 18px', borderRadius: 9, fontSize: 13, fontWeight: 500,
      cursor: 'pointer', transition: 'all .15s', fontFamily: "'DM Sans', sans-serif", ...style,
    }}
      onMouseEnter={e => { e.currentTarget.style.background = danger ? C.r100bg : C.darkEl; e.currentTarget.style.color = danger ? '#EF9A9A' : '#fff'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = danger ? '#EF9A9A' : C.darkMuted; }}
    >{children}</button>
  );
}

export function BtnAction({ children, onClick, variant = 'green', style = {} }) {
  const v = {
    green:  { bg: C.g900bg, color: C.g300, hover: '#0F5528' },
    orange: { bg: C.o100bg, color: C.o400, hover: '#3A1A00' },
    red:    { bg: C.r100bg, color: '#EF9A9A', hover: '#3A0808' },
    blue:   { bg: C.b100bg, color: '#64B5F6', hover: '#0E3050' },
    gray:   { bg: C.darkEl, color: C.darkMuted, hover: '#1E2C22' },
  };
  const s = v[variant] || v.gray;
  return (
    <button onClick={onClick} style={{
      background: s.bg, color: s.color, border: 'none', padding: '6px 14px', borderRadius: 7,
      fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'background .15s',
      fontFamily: "'DM Sans', sans-serif", ...style,
    }}
      onMouseEnter={e => e.currentTarget.style.background = s.hover}
      onMouseLeave={e => e.currentTarget.style.background = s.bg}
    >{children}</button>
  );
}

export function DarkInput({ label, placeholder, type = 'text', value, onChange, icon, rows, style = {} }) {
  const [focused, setFocused] = useState(false);
  if (rows) return (
    <div style={{ marginBottom: 16, ...style }}>
      {label && <label style={{ fontSize: 11, fontWeight: 700, color: C.darkHint, display: 'block', marginBottom: 7, textTransform: 'uppercase', letterSpacing: '.07em' }}>{label}</label>}
      <textarea
        placeholder={placeholder} value={value} onChange={onChange} rows={rows}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ width: '100%', background: C.darkEl, border: `1px solid ${focused ? C.g600 : C.darkBorder2}`, borderRadius: 9, padding: '10px 14px', fontSize: 13, color: '#fff', resize: 'vertical', fontFamily: "'DM Sans', sans-serif", outline: 'none', transition: 'border .2s' }}
      />
    </div>
  );
  return (
    <div style={{ marginBottom: 16, ...style }}>
      {label && <label style={{ fontSize: 11, fontWeight: 700, color: C.darkHint, display: 'block', marginBottom: 7, textTransform: 'uppercase', letterSpacing: '.07em' }}>{label}</label>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: C.darkEl, border: `1px solid ${focused ? C.g600 : C.darkBorder2}`, borderRadius: 9, padding: '10px 14px', transition: 'border .2s' }}>
        {icon && <span style={{ fontSize: 15, flexShrink: 0 }}>{icon}</span>}
        <input
          type={type} placeholder={placeholder} value={value} onChange={onChange}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 14, color: '#fff', fontFamily: "'DM Sans', sans-serif" }}
        />
      </div>
    </div>
  );
}

export function KpiCard({ icon, value, label, trend, up, accentColor }) {
  const ac = accentColor || C.g600;
  return (
    <div style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 14, padding: '16px 18px', borderTop: `2px solid ${ac}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div style={{ width: 36, height: 36, background: ac + '22', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17 }}>{icon}</div>
        {trend && (
          <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 10, background: up ? C.g900bg : C.r100bg, color: up ? C.g300 : '#EF9A9A' }}>
            {up ? '↑' : '↓'} {trend}
          </span>
        )}
      </div>
      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 3 }}>{value}</div>
      <div style={{ fontSize: 12, color: C.darkMuted }}>{label}</div>
    </div>
  );
}

export function DarkCard({ children, style = {}, pad = '20px 22px' }) {
  return <div style={{ background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 16, padding: pad, ...style }}>{children}</div>;
}

export function CardHeader({ title, right }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
      <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: '#fff' }}>{title}</h3>
      {right}
    </div>
  );
}

export function Modal({ show, onClose, title, children, width = 480 }) {
  if (!show) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ background: C.darkCard, border: `1px solid ${C.darkBorder2}`, borderRadius: 20, padding: 32, width, maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, color: '#fff' }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: C.darkMuted, cursor: 'pointer', fontSize: 20 }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Avatar({ name, size = 36, color = C.g600 }) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div style={{ width: size, height: size, background: color + '33', border: `1px solid ${color}55`, borderRadius: size > 40 ? 12 : 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: size * 0.36, color, flexShrink: 0 }}>
      {initials}
    </div>
  );
}

export function BarChart({ data, maxVal, height = 120, color = C.g600, accentColor = C.o500 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, height: '100%', justifyContent: 'flex-end' }}>
          <div style={{ fontSize: 9, color: C.darkHint }}>{d.label2 || ''}</div>
          <div style={{
            width: '100%', height: `${Math.max((d.val / maxVal) * 80, 3)}%`,
            background: d.accent ? accentColor : color,
            borderRadius: '4px 4px 0 0', transition: 'height .4s',
          }} />
          <div style={{ fontSize: 10, color: C.darkMuted, whiteSpace: 'nowrap' }}>{d.label}</div>
        </div>
      ))}
    </div>
  );
}
