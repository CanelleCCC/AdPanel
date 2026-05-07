// AdPanel Admin — Page de connexion
import React, { useState } from 'react';
import { C, BtnPrimary } from '../components/UI';

export default function LoginPage({ onLogin }) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCredentials = () => {
    if (!email || !password) { setError('Veuillez remplir tous les champs.'); return; }
    setError('');
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(2); }, 900);
  };

  const handleOtp = () => {
    const code = otp.join('');
    if (code.length < 6) { setError('Code incomplet.'); return; }
    setError('');
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 800);
  };

  const handleOtpInput = (i, val) => {
    const v = val.replace(/\D/g, '').slice(0, 1);
    const next = [...otp]; next[i] = v; setOtp(next);
    if (v && i < 5) document.getElementById(`otp-${i + 1}`)?.focus();
  };

  const handleOtpKey = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) document.getElementById(`otp-${i - 1}`)?.focus();
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', fontFamily: "'DM Sans', sans-serif", background: C.dark, position: 'relative', overflow: 'hidden' }}>
      {/* Bg grid */}
      <svg style={{ position: 'absolute', inset: 0, opacity: 0.05, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <defs><pattern id="g" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M 50 0 L 0 0 0 50" fill="none" stroke={C.g400} strokeWidth="1"/></pattern></defs>
        <rect width="100%" height="100%" fill="url(#g)"/>
      </svg>

      {/* Glow accents */}
      <div style={{ position: 'absolute', top: -150, right: -150, width: 500, height: 500, background: `radial-gradient(circle, ${C.g600}18 0%, transparent 70%)`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -100, left: -100, width: 350, height: 350, background: `radial-gradient(circle, ${C.o500}12 0%, transparent 70%)`, pointerEvents: 'none' }} />

      {/* LEFT PANEL */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: 60, position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: 400, width: '100%' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 52 }}>
            <div style={{ width: 44, height: 44, background: C.g600, borderRadius: 11, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><rect x="2" y="3" width="20" height="13" rx="2"/><rect x="10" y="16" width="4" height="5"/><rect x="6" y="21" width="12" height="2" rx="1"/></svg>
            </div>
            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: '#fff', lineHeight: 1 }}>
                Ad<span style={{ color: C.o500 }}>Panel</span>
              </div>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.g300, letterSpacing: '.12em', textTransform: 'uppercase', marginTop: 1 }}>Administration</div>
            </div>
          </div>

          {/* Headline */}
          <div style={{ marginBottom: 48 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: `${C.g600}22`, border: `1px solid ${C.g600}44`, color: C.g300, padding: '5px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600, marginBottom: 20, letterSpacing: '.04em' }}>
              🛡️ ACCÈS RESTREINT
            </div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 36, fontWeight: 800, color: '#fff', lineHeight: 1.1, marginBottom: 14 }}>
              Panneau de<br />contrôle <span style={{ color: C.g400 }}>sécurisé</span>
            </h1>
            <p style={{ color: C.darkMuted, fontSize: 15, lineHeight: 1.7 }}>
              Espace réservé à l'équipe AdPanel.<br />Gérez utilisateurs, transactions et litiges.
            </p>
          </div>

          {/* Security features */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { icon: '🔒', text: 'Connexion SSL 256-bit chiffrée' },
              { icon: '📱', text: 'Double authentification (2FA) obligatoire' },
              { icon: '📋', text: 'Toutes les actions sont journalisées' },
              { icon: '⏱️', text: 'Session expirée après 2h d\'inactivité' },
            ].map(b => (
              <div key={b.text} style={{ display: 'flex', alignItems: 'center', gap: 12, background: C.darkCard, border: `1px solid ${C.darkBorder}`, borderRadius: 10, padding: '11px 16px' }}>
                <span style={{ fontSize: 16 }}>{b.icon}</span>
                <span style={{ fontSize: 13, color: C.darkMuted }}>{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL — Form */}
      <div style={{ width: 480, background: C.darkCard, borderLeft: `1px solid ${C.darkBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 52px', position: 'relative', zIndex: 2 }}>
        <div style={{ width: '100%', animation: 'fadeUp .4s ease both' }}>

          {step === 1 && (
            <>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 800, color: '#fff', marginBottom: 6 }}>Connexion admin</h2>
              <p style={{ fontSize: 14, color: C.darkMuted, marginBottom: 32 }}>Entrez vos identifiants administrateur</p>

              {/* Email */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: C.darkHint, display: 'block', marginBottom: 7, textTransform: 'uppercase', letterSpacing: '.07em' }}>Adresse email</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: C.darkEl, border: `1px solid ${C.darkBorder2}`, borderRadius: 10, padding: '12px 14px' }}>
                  <span>✉️</span>
                  <input
                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="admin@adpanel.cm"
                    onKeyDown={e => e.key === 'Enter' && handleCredentials()}
                    style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 14, color: '#fff', fontFamily: "'DM Sans', sans-serif" }}
                  />
                </div>
              </div>

              {/* Password */}
              <div style={{ marginBottom: 28 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: C.darkHint, display: 'block', marginBottom: 7, textTransform: 'uppercase', letterSpacing: '.07em' }}>Mot de passe</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: C.darkEl, border: `1px solid ${C.darkBorder2}`, borderRadius: 10, padding: '12px 14px' }}>
                  <span>🔒</span>
                  <input
                    type={showPwd ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    onKeyDown={e => e.key === 'Enter' && handleCredentials()}
                    style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontSize: 14, color: '#fff', fontFamily: "'DM Sans', sans-serif" }}
                  />
                  <button onClick={() => setShowPwd(!showPwd)} style={{ background: 'none', border: 'none', color: C.darkMuted, cursor: 'pointer', fontSize: 14 }}>{showPwd ? '🙈' : '👁️'}</button>
                </div>
              </div>

              {error && <div style={{ background: C.r100bg, border: `1px solid ${C.r500}44`, borderRadius: 8, padding: '9px 14px', marginBottom: 16, fontSize: 13, color: '#EF9A9A' }}>⚠️ {error}</div>}

              <BtnPrimary onClick={handleCredentials} disabled={loading} fullWidth style={{ padding: '14px', fontSize: 15, marginBottom: 20 }}>
                {loading ? 'Vérification...' : 'Continuer →'}
              </BtnPrimary>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span style={{ color: C.g300, cursor: 'pointer' }}>Mot de passe oublié ?</span>
                <a href="http://localhost:5173" style={{ color: C.darkHint }}>← Site principal</a>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div style={{ width: 52, height: 52, background: `${C.g600}33`, border: `1px solid ${C.g600}44`, borderRadius: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, marginBottom: 24 }}>📱</div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 800, color: '#fff', marginBottom: 8 }}>Vérification 2FA</h2>
              <p style={{ fontSize: 14, color: C.darkMuted, marginBottom: 32, lineHeight: 1.6 }}>
                Code à 6 chiffres envoyé sur votre téléphone et email admin.
              </p>

              {/* OTP inputs */}
              <div style={{ marginBottom: 28 }}>
                <label style={{ fontSize: 11, fontWeight: 700, color: C.darkHint, display: 'block', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '.07em' }}>Code de vérification</label>
                <div style={{ display: 'flex', gap: 9, justifyContent: 'center' }}>
                  {otp.map((val, i) => (
                    <input
                      key={i} id={`otp-${i}`}
                      maxLength={1} value={val}
                      onChange={e => handleOtpInput(i, e.target.value)}
                      onKeyDown={e => handleOtpKey(i, e)}
                      style={{
                        width: 52, height: 58, textAlign: 'center', fontSize: 22, fontWeight: 800,
                        background: C.darkEl, border: `1.5px solid ${val ? C.g600 : C.darkBorder2}`,
                        borderRadius: 10, color: '#fff', outline: 'none',
                        fontFamily: "'Syne', sans-serif", transition: 'border .15s',
                      }}
                    />
                  ))}
                </div>
              </div>

              {error && <div style={{ background: C.r100bg, border: `1px solid ${C.r500}44`, borderRadius: 8, padding: '9px 14px', marginBottom: 16, fontSize: 13, color: '#EF9A9A' }}>⚠️ {error}</div>}

              <BtnPrimary onClick={handleOtp} disabled={loading} fullWidth style={{ padding: '14px', fontSize: 15, marginBottom: 16 }}>
                {loading ? 'Connexion...' : '🔓 Accéder au panneau'}
              </BtnPrimary>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span style={{ color: C.g300, cursor: 'pointer' }}>Renvoyer le code</span>
                <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: C.darkMuted, cursor: 'pointer', fontSize: 13 }}>← Retour</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
