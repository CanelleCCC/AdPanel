// AdPanel — Login / Register Pages
import React, { useState } from 'react';
import { LogoMark, BtnSolid } from '../components/UI';

const c = {
  green: '#1A6B3A', greenPale: '#E8F5EE', greenLight: '#2A8F4F',
  orange: '#E8630A', orangePale: '#FFF3E8',
  ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
};

function AuthInput({ label, type = 'text', placeholder, icon, value, onChange }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 6 }}>{label}</label>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        border: `1.5px solid ${focused ? c.green : c.border}`,
        borderRadius: 10, padding: '11px 14px', background: c.white,
        transition: 'border-color .2s',
      }}>
        {icon && <span style={{ fontSize: 16 }}>{icon}</span>}
        <input
          type={type} placeholder={placeholder} value={value} onChange={onChange}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, color: c.ink, fontFamily: "'DM Sans', sans-serif" }}
        />
      </div>
    </div>
  );
}

export function LoginPage({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginType, setLoginType] = useState('email');

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', fontFamily: "'DM Sans', sans-serif",
      background: c.offwhite,
    }}>
      {/* Left — Illustration */}
      <div style={{
        flex: 1, background: `linear-gradient(135deg, ${c.green} 0%, ${c.greenLight} 60%, ${c.orange} 100%)`,
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        alignItems: 'center', padding: 48, position: 'relative', overflow: 'hidden',
      }}>
        {/* Grid */}
        <svg style={{ position: 'absolute', inset: 0, opacity: 0.12, width: '100%', height: '100%' }}>
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          <div style={{ marginBottom: 32, display: 'flex', justifyContent: 'center' }}>
            <LogoMark size={60} />
          </div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 36, fontWeight: 800, color: '#fff', marginBottom: 16, lineHeight: 1.1 }}>
            La pub extérieure<br />n'a jamais été<br />aussi simple
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 15, lineHeight: 1.7, maxWidth: 340 }}>
            Réservez votre prochain panneau en quelques clics. Plus de 1 200 emplacements disponibles au Cameroun.
          </p>

          {/* Floating card */}
          <div style={{
            background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)', borderRadius: 14, padding: '16px 24px',
            marginTop: 40, display: 'flex', gap: 20, justifyContent: 'center',
          }}>
            {[{ num: '1 240+', label: 'Panneaux' }, { num: '340+', label: 'Clients' }, { num: '98%', label: 'Satisfaction' }].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: '#fff' }}>{s.num}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — Login form */}
      <div style={{
        width: 480, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '48px 56px', background: c.white,
      }}>
        <div style={{ marginBottom: 36 }}>
          <div onClick={() => onNavigate('/')} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', marginBottom: 32 }}>
            <LogoMark size={32} />
            <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, color: c.ink }}>
              Ad<span style={{ color: c.orange }}>Panel</span>
            </span>
          </div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 800, color: c.ink, marginBottom: 6 }}>Connexion</h2>
          <p style={{ fontSize: 14, color: c.muted }}>Bon retour sur AdPanel</p>
        </div>

        {/* Login method tabs */}
        <div style={{ display: 'flex', gap: 0, border: `1.5px solid ${c.border}`, borderRadius: 10, marginBottom: 24, overflow: 'hidden' }}>
          {[{ key: 'email', label: '✉️ Email' }, { key: 'phone', label: '📱 Téléphone' }].map(t => (
            <button
              key={t.key} onClick={() => setLoginType(t.key)}
              style={{
                flex: 1, padding: '10px', border: 'none',
                background: loginType === t.key ? c.greenPale : 'transparent',
                color: loginType === t.key ? c.green : c.muted,
                fontSize: 13, fontWeight: loginType === t.key ? 600 : 400,
                cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", transition: 'all .15s',
              }}
            >{t.label}</button>
          ))}
        </div>

        {loginType === 'email' ? (
          <>
            <AuthInput label="Adresse email" type="email" placeholder="votre@email.com" icon="✉️" value={email} onChange={e => setEmail(e.target.value)} />
            <AuthInput label="Mot de passe" type="password" placeholder="••••••••" icon="🔒" value={password} onChange={e => setPassword(e.target.value)} />
          </>
        ) : (
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 6 }}>Numéro de téléphone</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ border: `1.5px solid ${c.border}`, borderRadius: 10, padding: '11px 14px', fontSize: 14, color: c.ink, background: c.offwhite }}>
                🇨🇲 +237
              </div>
              <input
                type="tel" placeholder="6XX XXX XXX"
                style={{ flex: 1, border: `1.5px solid ${c.border}`, borderRadius: 10, padding: '11px 14px', fontSize: 14, color: c.ink, outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
              />
            </div>
          </div>
        )}

        {loginType === 'email' && (
          <div style={{ textAlign: 'right', marginBottom: 20 }}>
            <span style={{ fontSize: 13, color: c.green, cursor: 'pointer', fontWeight: 500 }}>Mot de passe oublié ?</span>
          </div>
        )}

        <button
          onClick={() => onNavigate('/dashboard')}
          style={{
            width: '100%', background: c.green, color: '#fff', border: 'none',
            padding: 14, borderRadius: 10, fontSize: 15, fontWeight: 700,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", marginBottom: 16,
          }}
        >
          Se connecter →
        </button>

        {/* Google / Quick login */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{ flex: 1, height: 1, background: c.border }} />
          <span style={{ fontSize: 12, color: c.muted }}>ou continuer avec</span>
          <div style={{ flex: 1, height: 1, background: c.border }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
          {[{ icon: '🇬', label: 'Google' }, { icon: '📘', label: 'Facebook' }].map(p => (
            <button key={p.label} style={{
              padding: '11px', borderRadius: 10, border: `1.5px solid ${c.border}`,
              background: 'transparent', fontSize: 13, color: c.ink, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center',
              fontFamily: "'DM Sans', sans-serif",
            }}>
              <span>{p.icon}</span> {p.label}
            </button>
          ))}
        </div>

        <p style={{ textAlign: 'center', fontSize: 13, color: c.muted }}>
          Pas encore de compte ?{' '}
          <span onClick={() => onNavigate('/register')} style={{ color: c.green, fontWeight: 600, cursor: 'pointer' }}>
            S'inscrire gratuitement
          </span>
        </p>
      </div>
    </div>
  );
}

export function RegisterPage({ onNavigate }) {
  const [accountType, setAccountType] = useState('client');
  const [step, setStep] = useState(1);

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: c.offwhite, fontFamily: "'DM Sans', sans-serif", padding: '32px 20px',
    }}>
      <div style={{ background: c.white, borderRadius: 20, padding: 48, width: '100%', maxWidth: 520, border: `1px solid ${c.border}` }}>
        <div onClick={() => onNavigate('/')} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', marginBottom: 32 }}>
          <LogoMark size={32} />
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, color: c.ink }}>
            Ad<span style={{ color: c.orange }}>Panel</span>
          </span>
        </div>

        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 800, color: c.ink, marginBottom: 6 }}>Créer un compte</h2>
        <p style={{ fontSize: 14, color: c.muted, marginBottom: 28 }}>Rejoignez AdPanel gratuitement</p>

        {/* Account type selector */}
        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '.06em' }}>
            Je suis un...
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[
              { key: 'client', label: 'Annonceur', icon: '📢', desc: 'Je cherche des panneaux' },
              { key: 'vendeur', label: 'Vendeur', icon: '🏗️', desc: 'Je loue des panneaux' },
            ].map(t => (
              <div
                key={t.key} onClick={() => setAccountType(t.key)}
                style={{
                  border: `2px solid ${accountType === t.key ? c.green : c.border}`,
                  borderRadius: 12, padding: '14px 16px', cursor: 'pointer',
                  background: accountType === t.key ? c.greenPale : 'transparent',
                  transition: 'all .15s',
                }}
              >
                <div style={{ fontSize: 22, marginBottom: 6 }}>{t.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 14, color: accountType === t.key ? c.green : c.ink }}>{t.label}</div>
                <div style={{ fontSize: 12, color: c.muted }}>{t.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <AuthInput label="Prénom et nom" placeholder="Jean-Claude Mbarga" icon="👤" />
        <AuthInput label="Email" type="email" placeholder="votre@email.com" icon="✉️" />
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 6 }}>Téléphone (Mobile Money)</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ border: `1.5px solid ${c.border}`, borderRadius: 10, padding: '11px 14px', fontSize: 14, color: c.ink, background: c.offwhite }}>
              🇨🇲 +237
            </div>
            <input type="tel" placeholder="6XX XXX XXX" style={{ flex: 1, border: `1.5px solid ${c.border}`, borderRadius: 10, padding: '11px 14px', fontSize: 14, color: c.ink, outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
          </div>
        </div>
        <AuthInput label="Mot de passe" type="password" placeholder="Minimum 8 caractères" icon="🔒" />

        {accountType === 'vendeur' && (
          <div style={{ background: c.offwhite, borderRadius: 10, padding: '14px 16px', marginBottom: 16, fontSize: 13, color: c.muted }}>
            ℹ️ En tant que vendeur, vous devrez fournir vos documents légaux (RCCM, CNI) pour la vérification de votre compte.
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 24 }}>
          <input type="checkbox" style={{ marginTop: 2, accentColor: c.green }} />
          <span style={{ fontSize: 13, color: c.muted, lineHeight: 1.5 }}>
            J'accepte les{' '}
            <span style={{ color: c.green, cursor: 'pointer' }}>Conditions Générales d'Utilisation</span>{' '}
            et la{' '}
            <span style={{ color: c.green, cursor: 'pointer' }}>Politique de confidentialité</span>
          </span>
        </div>

        <button
          onClick={() => onNavigate(accountType === 'vendeur' ? '/dashboard-vendeur' : '/dashboard')}
          style={{
            width: '100%', background: c.green, color: '#fff', border: 'none',
            padding: 14, borderRadius: 10, fontSize: 15, fontWeight: 700,
            cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", marginBottom: 16,
          }}
        >
          Créer mon compte →
        </button>

        <p style={{ textAlign: 'center', fontSize: 13, color: c.muted }}>
          Déjà un compte ?{' '}
          <span onClick={() => onNavigate('/login')} style={{ color: c.green, fontWeight: 600, cursor: 'pointer' }}>
            Se connecter
          </span>
        </p>
      </div>
    </div>
  );
}
