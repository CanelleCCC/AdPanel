// AdPanel — Admin Login Page
import React, { useState } from 'react';

const c = {
  green: '#1A6B3A', greenPale: '#E8F5EE', greenLight: '#2A8F4F',
  orange: '#E8630A', orangePale: '#FFF3E8',
  ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
  dark: '#0A1208', darkCard: '#111D14',
};

export default function AdminLoginPage({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code2FA, setCode2FA] = useState('');
  const [step, setStep] = useState(1); // 1=credentials, 2=2FA
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(2); }, 900);
  };

  const handleVerify = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onNavigate('/admin/dashboard'); }, 800);
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', fontFamily: "'DM Sans', sans-serif",
      background: c.dark, position: 'relative', overflow: 'hidden',
    }}>
      {/* Background grid */}
      <svg style={{ position: 'absolute', inset: 0, opacity: 0.06, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <defs>
          <pattern id="admingrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#1A6B3A" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#admingrid)" />
      </svg>

      {/* Accent circles */}
      <div style={{ position: 'absolute', top: -120, right: -120, width: 400, height: 400, background: 'rgba(26,107,58,0.12)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -80, left: -80, width: 280, height: 280, background: 'rgba(232,99,10,0.08)', borderRadius: '50%', pointerEvents: 'none' }} />

      {/* Left branding panel */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center',
        alignItems: 'center', padding: 60, position: 'relative', zIndex: 2,
      }}>
        <div style={{ textAlign: 'center', maxWidth: 380 }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 48 }}>
            <div style={{ width: 48, height: 48, background: c.green, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
                <rect x="2" y="3" width="20" height="13" rx="2" />
                <rect x="10" y="16" width="4" height="5" />
                <rect x="6" y="21" width="12" height="2" rx="1" />
              </svg>
            </div>
            <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 800, color: '#fff' }}>
              Ad<span style={{ color: c.orange }}>Panel</span>
            </span>
          </div>

          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(26,107,58,0.2)', border: '1px solid rgba(26,107,58,0.4)',
            color: '#6EE09A', padding: '6px 16px', borderRadius: 20, fontSize: 12,
            fontWeight: 600, marginBottom: 28, letterSpacing: '.06em',
          }}>
            🛡️ ACCÈS ADMINISTRATION
          </div>

          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontSize: 34, fontWeight: 800,
            color: '#fff', lineHeight: 1.1, marginBottom: 16,
          }}>
            Panneau de contrôle<br /><span style={{ color: c.green }}>AdPanel</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, lineHeight: 1.7, marginBottom: 40 }}>
            Espace réservé à l'équipe d'administration. Gérez les utilisateurs, les contenus et les transactions de la plateforme.
          </p>

          {/* Security badges */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { icon: '🔒', text: 'Connexion chiffrée SSL 256-bit' },
              { icon: '📱', text: 'Authentification à deux facteurs' },
              { icon: '📋', text: 'Toutes les actions sont journalisées' },
            ].map(b => (
              <div key={b.text} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 10, padding: '12px 16px',
              }}>
                <span style={{ fontSize: 16 }}>{b.icon}</span>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div style={{
        width: 480, background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(20px)',
        borderLeft: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '48px 52px', position: 'relative', zIndex: 2,
      }}>
        {step === 1 ? (
          <>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 800, color: '#fff', marginBottom: 6 }}>
              Connexion admin
            </h2>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', marginBottom: 32 }}>
              Entrez vos identifiants administrateur
            </p>

            {/* Email */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: 8 }}>
                Adresse email
              </label>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                border: `1.5px solid rgba(255,255,255,0.12)`, borderRadius: 10,
                padding: '12px 14px', background: 'rgba(255,255,255,0.05)',
              }}>
                <span style={{ fontSize: 15 }}>✉️</span>
                <input
                  type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="admin@adpanel.cm"
                  style={{
                    flex: 1, border: 'none', outline: 'none', background: 'transparent',
                    fontSize: 14, color: '#fff', fontFamily: "'DM Sans', sans-serif",
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ marginBottom: 28 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: 8 }}>
                Mot de passe
              </label>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                border: `1.5px solid rgba(255,255,255,0.12)`, borderRadius: 10,
                padding: '12px 14px', background: 'rgba(255,255,255,0.05)',
              }}>
                <span style={{ fontSize: 15 }}>🔒</span>
                <input
                  type={showPassword ? 'text' : 'password'} value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  style={{
                    flex: 1, border: 'none', outline: 'none', background: 'transparent',
                    fontSize: 14, color: '#fff', fontFamily: "'DM Sans', sans-serif",
                  }}
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: 14 }}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button
              onClick={handleLogin}
              disabled={loading}
              style={{
                width: '100%', background: c.green, color: '#fff', border: 'none',
                padding: '14px', borderRadius: 10, fontSize: 15, fontWeight: 700,
                cursor: loading ? 'wait' : 'pointer', fontFamily: "'DM Sans', sans-serif",
                opacity: loading ? 0.8 : 1, transition: 'all .2s', marginBottom: 20,
              }}
            >
              {loading ? 'Vérification...' : 'Continuer →'}
            </button>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <span
                onClick={() => onNavigate('/')}
                style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', cursor: 'pointer' }}
              >
                ← Retour au site
              </span>
            </div>
          </>
        ) : (
          <>
            <div style={{
              width: 56, height: 56, background: 'rgba(26,107,58,0.2)', borderRadius: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 26, marginBottom: 24,
            }}>📱</div>

            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 6 }}>
              Vérification 2FA
            </h2>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', marginBottom: 32, lineHeight: 1.6 }}>
              Un code à 6 chiffres a été envoyé à votre téléphone et email d'administrateur.
            </p>

            {/* OTP input */}
            <div style={{ marginBottom: 28 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.6)', display: 'block', marginBottom: 10 }}>
                Code de vérification
              </label>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                {Array.from({ length: 6 }, (_, i) => (
                  <input
                    key={i}
                    maxLength={1}
                    value={code2FA[i] || ''}
                    onChange={e => {
                      const val = e.target.value.replace(/\D/g, '');
                      const arr = code2FA.split('');
                      arr[i] = val;
                      setCode2FA(arr.join(''));
                    }}
                    style={{
                      width: 50, height: 56, textAlign: 'center', fontSize: 22, fontWeight: 700,
                      border: `1.5px solid rgba(255,255,255,0.15)`, borderRadius: 10,
                      background: 'rgba(255,255,255,0.06)', color: '#fff',
                      outline: 'none', fontFamily: "'Syne', sans-serif",
                    }}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={handleVerify}
              disabled={loading}
              style={{
                width: '100%', background: c.green, color: '#fff', border: 'none',
                padding: '14px', borderRadius: 10, fontSize: 15, fontWeight: 700,
                cursor: loading ? 'wait' : 'pointer', fontFamily: "'DM Sans', sans-serif",
                marginBottom: 16,
              }}
            >
              {loading ? 'Connexion...' : 'Accéder au panneau →'}
            </button>

            <div style={{ textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>
              Pas reçu ?{' '}
              <span style={{ color: c.green, cursor: 'pointer' }}>Renvoyer le code</span>
              {' · '}
              <span onClick={() => setStep(1)} style={{ cursor: 'pointer' }}>Retour</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
