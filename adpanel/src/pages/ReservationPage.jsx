// AdPanel — Reservation Page (Booking Funnel)
import React, { useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import { BtnSolid, BtnOutline, Tag } from '../components/UI';

const c = {
  green: '#1A6B3A', greenPale: '#E8F5EE', orange: '#E8630A', orangePale: '#FFF3E8',
  gold: '#C49A00', ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
};

const steps = [
  { num: 1, label: 'Détails' },
  { num: 2, label: 'Visuel' },
  { num: 3, label: 'Paiement' },
  { num: 4, label: 'Confirmation' },
];

const paymentMethods = [
  { id: 'mtn', label: 'MTN Mobile Money', icon: '📱', color: '#FFCC00', desc: 'Paiement instantané via votre compte MTN' },
  { id: 'orange', label: 'Orange Money', icon: '🔶', color: '#FF6600', desc: 'Paiement via Orange Money Cameroun' },
  { id: 'visa', label: 'Carte bancaire', icon: '💳', color: '#1A1F71', desc: 'Visa / Mastercard sécurisé' },
  { id: 'virement', label: 'Virement bancaire', icon: '🏦', color: c.green, desc: 'Virement UBA, Afriland, SCB...' },
];

export default function ReservationPage({ onNavigate, panelId }) {
  const [step, setStep] = useState(1);
  const [duration, setDuration] = useState('month');
  const [startDate, setStartDate] = useState('');
  const [payMethod, setPayMethod] = useState('mtn');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [fileName, setFileName] = useState('');
  const [uploadDone, setUploadDone] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const fileRef = useRef();

  const panel = {
    name: 'Grand Unipôle — Carrefour Obili', location: 'Yaoundé · Axe Mvolyé',
    pricing: { week: 35000, fortnight: 65000, month: 120000, quarter: 300000 },
    gradient: `linear-gradient(135deg, #C49A00 0%, #E8630A 100%)`,
  };
  const durations = [
    { key: 'week', label: 'Semaine', days: 7 },
    { key: 'fortnight', label: 'Quinzaine', days: 15 },
    { key: 'month', label: 'Mois', days: 30 },
    { key: 'quarter', label: 'Trimestre', days: 90 },
  ];
  const price = panel.pricing[duration];
  const tva = Math.round(price * 0.1925);
  const total = price + tva;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: c.offwhite, minHeight: '100vh' }}>
      <Navbar onNavigate={onNavigate} />

      {/* Progress bar */}
      <div style={{ background: c.white, borderBottom: `1px solid ${c.border}`, padding: '20px 40px' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 0 }}>
          {steps.map((s, i) => (
            <React.Fragment key={s.num}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: '50%',
                  background: step > s.num ? c.green : step === s.num ? c.green : c.border,
                  color: step >= s.num ? '#fff' : c.muted,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700, transition: 'all .3s',
                }}>
                  {step > s.num ? '✓' : s.num}
                </div>
                <span style={{
                  fontSize: 12, fontWeight: step === s.num ? 600 : 400,
                  color: step === s.num ? c.green : c.muted,
                }}>{s.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div style={{ flex: 1, height: 2, background: step > s.num ? c.green : c.border, margin: '0 8px', marginBottom: 22, transition: 'background .3s' }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: '32px auto', padding: '0 40px', display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32 }}>
        {/* Main content */}
        <div>

          {/* STEP 1 — Details */}
          {step === 1 && (
            <div style={{ background: c.white, borderRadius: 20, padding: 32, border: `1px solid ${c.border}` }}>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: c.ink, marginBottom: 6 }}>Détails de la réservation</h2>
              <p style={{ color: c.muted, fontSize: 14, marginBottom: 28 }}>Définissez la durée et les dates de votre campagne</p>

              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '.06em' }}>Durée de la campagne</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
                  {durations.map(d => (
                    <button
                      key={d.key} onClick={() => setDuration(d.key)}
                      style={{
                        padding: 14, borderRadius: 12, textAlign: 'center',
                        border: `2px solid ${duration === d.key ? c.green : c.border}`,
                        background: duration === d.key ? c.greenPale : 'transparent',
                        cursor: 'pointer', transition: 'all .15s',
                      }}
                    >
                      <div style={{ fontSize: 12, color: duration === d.key ? c.green : c.muted, fontWeight: 600, marginBottom: 4 }}>{d.label}</div>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: duration === d.key ? c.green : c.ink }}>
                        {panel.pricing[d.key].toLocaleString()}
                      </div>
                      <div style={{ fontSize: 11, color: c.muted }}>XAF</div>
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: 28 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '.06em' }}>Date de début</label>
                <input
                  type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
                  style={{
                    width: '100%', padding: '11px 14px', border: `1.5px solid ${c.border}`,
                    borderRadius: 10, fontSize: 14, color: c.ink, background: c.white,
                    fontFamily: "'DM Sans', sans-serif", outline: 'none',
                  }}
                />
              </div>

              <div style={{ background: c.offwhite, borderRadius: 12, padding: '16px 20px', marginBottom: 28 }}>
                <div style={{ display: 'flex', gap: 16, fontSize: 13 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: c.muted, marginBottom: 4 }}>Début de diffusion</div>
                    <div style={{ fontWeight: 600, color: c.ink }}>{startDate || '— à choisir'}</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: c.muted, marginBottom: 4 }}>Fin de diffusion</div>
                    <div style={{ fontWeight: 600, color: c.ink }}>
                      {startDate && duration ? (() => {
                        const d = new Date(startDate);
                        d.setDate(d.getDate() + (durations.find(x => x.key === duration)?.days || 30));
                        return d.toLocaleDateString('fr-FR');
                      })() : '— à choisir'}
                    </div>
                  </div>
                </div>
              </div>

              <BtnSolid onClick={() => setStep(2)} fullWidth style={{ padding: '13px', fontSize: 15 }}>
                Continuer →
              </BtnSolid>
            </div>
          )}

          {/* STEP 2 — Visual upload */}
          {step === 2 && (
            <div style={{ background: c.white, borderRadius: 20, padding: 32, border: `1px solid ${c.border}` }}>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: c.ink, marginBottom: 6 }}>Votre visuel publicitaire</h2>
              <p style={{ color: c.muted, fontSize: 14, marginBottom: 28 }}>Uploadez l'image ou la vidéo de votre publicité</p>

              <div
                onClick={() => fileRef.current.click()}
                style={{
                  border: `2px dashed ${uploadDone ? c.green : c.border}`, borderRadius: 16,
                  padding: '48px 24px', textAlign: 'center', cursor: 'pointer',
                  background: uploadDone ? c.greenPale : c.offwhite, transition: 'all .2s',
                  marginBottom: 24,
                }}
              >
                <input
                  ref={fileRef} type="file" style={{ display: 'none' }}
                  accept="image/*,video/*"
                  onChange={e => { if (e.target.files[0]) { setFileName(e.target.files[0].name); setUploadDone(true); } }}
                />
                {uploadDone ? (
                  <>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
                    <div style={{ fontWeight: 600, color: c.green, fontSize: 14 }}>{fileName}</div>
                    <div style={{ color: c.muted, fontSize: 12, marginTop: 6 }}>Cliquez pour changer le fichier</div>
                  </>
                ) : (
                  <>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>📁</div>
                    <div style={{ fontWeight: 600, color: c.ink, fontSize: 15, marginBottom: 6 }}>Déposez votre fichier ici</div>
                    <div style={{ color: c.muted, fontSize: 13 }}>Formats acceptés : JPG, PNG (images) · MP4 (vidéo pour LED)</div>
                    <div style={{ color: c.muted, fontSize: 12, marginTop: 4 }}>Taille max : 50 MB</div>
                  </>
                )}
              </div>

              <div style={{ background: c.offwhite, borderRadius: 12, padding: 16, marginBottom: 24 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: c.ink, marginBottom: 10 }}>Spécifications techniques</div>
                {[
                  { label: 'Dimensions recommandées', value: '6000px × 10000px (ratio 3:5)' },
                  { label: 'Résolution', value: '72 DPI minimum' },
                  { label: 'Espace colorimétrique', value: 'CMJN ou RVB' },
                  { label: 'Format vidéo', value: 'MP4, H.264, max 30s (LED uniquement)' },
                ].map(s => (
                  <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '5px 0', borderBottom: `1px solid ${c.border}` }}>
                    <span style={{ color: c.muted }}>{s.label}</span>
                    <span style={{ color: c.ink, fontWeight: 500 }}>{s.value}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <BtnOutline onClick={() => setStep(1)} style={{ flex: 1, justifyContent: 'center', display: 'flex' }}>← Retour</BtnOutline>
                <BtnSolid onClick={() => setStep(3)} style={{ flex: 2, padding: '13px', fontSize: 15 }}>
                  {uploadDone ? 'Continuer →' : 'Passer cette étape →'}
                </BtnSolid>
              </div>
            </div>
          )}

          {/* STEP 3 — Payment */}
          {step === 3 && (
            <div style={{ background: c.white, borderRadius: 20, padding: 32, border: `1px solid ${c.border}` }}>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: c.ink, marginBottom: 6 }}>Paiement sécurisé</h2>
              <p style={{ color: c.muted, fontSize: 14, marginBottom: 28 }}>Choisissez votre méthode de paiement préférée</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
                {paymentMethods.map(m => (
                  <div
                    key={m.id} onClick={() => setPayMethod(m.id)}
                    style={{
                      border: `2px solid ${payMethod === m.id ? c.green : c.border}`,
                      borderRadius: 12, padding: '16px 20px', cursor: 'pointer',
                      background: payMethod === m.id ? c.greenPale : 'transparent',
                      display: 'flex', alignItems: 'center', gap: 16, transition: 'all .15s',
                    }}
                  >
                    <div style={{ width: 40, height: 40, background: m.color + '20', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{m.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: c.ink }}>{m.label}</div>
                      <div style={{ fontSize: 12, color: c.muted }}>{m.desc}</div>
                    </div>
                    <div style={{
                      width: 18, height: 18, borderRadius: '50%', border: `2px solid ${payMethod === m.id ? c.green : c.border}`,
                      background: payMethod === m.id ? c.green : 'transparent', flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {payMethod === m.id && <div style={{ width: 8, height: 8, background: '#fff', borderRadius: '50%' }} />}
                    </div>
                  </div>
                ))}
              </div>

              {/* Dynamic payment form */}
              {(payMethod === 'mtn' || payMethod === 'orange') && (
                <div style={{ marginBottom: 24 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 8 }}>
                    Numéro {payMethod === 'mtn' ? 'MTN' : 'Orange'} Mobile Money
                  </label>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 10, border: `1.5px solid ${c.border}`,
                    borderRadius: 10, padding: '11px 14px', background: c.white,
                  }}>
                    <span style={{ fontSize: 14, color: c.muted }}>+237</span>
                    <div style={{ width: 1, height: 20, background: c.border }} />
                    <input
                      value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)}
                      placeholder="6XX XXX XXX" type="tel"
                      style={{ flex: 1, border: 'none', outline: 'none', fontSize: 14, color: c.ink }}
                    />
                  </div>
                </div>
              )}

              {payMethod === 'visa' && (
                <div style={{ marginBottom: 24 }}>
                  {[
                    { label: 'Numéro de carte', placeholder: '1234 5678 9012 3456', type: 'text' },
                    { label: 'Titulaire de la carte', placeholder: 'NOM PRÉNOM', type: 'text' },
                  ].map(f => (
                    <div key={f.label} style={{ marginBottom: 12 }}>
                      <label style={{ fontSize: 13, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 6 }}>{f.label}</label>
                      <input
                        placeholder={f.placeholder} type={f.type}
                        style={{ width: '100%', border: `1.5px solid ${c.border}`, borderRadius: 10, padding: '11px 14px', fontSize: 14, color: c.ink, outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
                      />
                    </div>
                  ))}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    {[
                      { label: 'Expiration', placeholder: 'MM/AA' },
                      { label: 'CVV', placeholder: '***' },
                    ].map(f => (
                      <div key={f.label}>
                        <label style={{ fontSize: 13, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 6 }}>{f.label}</label>
                        <input placeholder={f.placeholder} style={{ width: '100%', border: `1.5px solid ${c.border}`, borderRadius: 10, padding: '11px 14px', fontSize: 14, color: c.ink, outline: 'none', fontFamily: "'DM Sans', sans-serif" }} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: 12 }}>
                <BtnOutline onClick={() => setStep(2)} style={{ flex: 1, justifyContent: 'center', display: 'flex' }}>← Retour</BtnOutline>
                <BtnSolid onClick={() => { setStep(4); setConfirmed(true); }} style={{ flex: 2, padding: '13px', fontSize: 15 }}>
                  Payer {total.toLocaleString()} XAF →
                </BtnSolid>
              </div>
              <div style={{ textAlign: 'center', marginTop: 12, fontSize: 12, color: c.muted }}>
                🔒 Paiement chiffré 256-bit SSL
              </div>
            </div>
          )}

          {/* STEP 4 — Confirmation */}
          {step === 4 && (
            <div style={{ background: c.white, borderRadius: 20, padding: 40, border: `1px solid ${c.border}`, textAlign: 'center' }}>
              <div style={{
                width: 72, height: 72, background: c.greenPale, borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 32, margin: '0 auto 20px',
              }}>✅</div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 800, color: c.ink, marginBottom: 8 }}>
                Réservation confirmée !
              </h2>
              <p style={{ color: c.muted, fontSize: 15, marginBottom: 28, maxWidth: 400, margin: '0 auto 28px' }}>
                Votre réservation a bien été enregistrée. Un email de confirmation a été envoyé et un SMS de récapitulatif vous a été transmis.
              </p>
              <div style={{ background: c.offwhite, borderRadius: 14, padding: '20px', marginBottom: 28, textAlign: 'left' }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 15, color: c.ink, marginBottom: 12 }}>Récapitulatif</div>
                {[
                  { label: 'Numéro de réservation', value: '#ADPl-2026-04-8742' },
                  { label: 'Panneau', value: panel.name },
                  { label: 'Localisation', value: panel.location },
                  { label: 'Durée', value: durations.find(d => d.key === duration)?.label },
                  { label: 'Montant payé', value: total.toLocaleString() + ' XAF' },
                ].map(r => (
                  <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '7px 0', borderBottom: `1px solid ${c.border}` }}>
                    <span style={{ color: c.muted }}>{r.label}</span>
                    <span style={{ fontWeight: 600, color: r.label === 'Montant payé' ? c.green : c.ink }}>{r.value}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <BtnSolid onClick={() => onNavigate('/dashboard')}>Voir mes réservations →</BtnSolid>
                <BtnOutline onClick={() => onNavigate('/')}>Retour à l'accueil</BtnOutline>
              </div>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div style={{ position: 'sticky', top: 90, height: 'fit-content' }}>
          <div style={{ background: c.white, border: `1.5px solid ${c.border}`, borderRadius: 20, padding: 24 }}>
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 700, color: c.ink, marginBottom: 16 }}>Résumé de commande</div>

            <div style={{ height: 100, background: panel.gradient, borderRadius: 10, marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 70, height: 44, background: 'rgba(255,255,255,0.9)', borderRadius: 4, padding: 6 }}>
                {[100, 60, 80].map((w, i) => (
                  <div key={i} style={{ height: 6, background: 'rgba(0,0,0,0.15)', borderRadius: 3, marginBottom: 3, width: `${w}%` }} />
                ))}
              </div>
            </div>

            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, color: c.ink, marginBottom: 4 }}>{panel.name}</div>
            <div style={{ fontSize: 12, color: c.muted, marginBottom: 16 }}>📍 {panel.location}</div>

            <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: 16 }}>
              {[
                { label: 'Durée', value: durations.find(d => d.key === duration)?.label || '—' },
                { label: 'Prix HT', value: price.toLocaleString() + ' XAF' },
                { label: 'TVA (19.25%)', value: tva.toLocaleString() + ' XAF' },
              ].map(r => (
                <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: c.muted, marginBottom: 8 }}>
                  <span>{r.label}</span><span>{r.value}</span>
                </div>
              ))}
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16,
                color: c.ink, paddingTop: 10, borderTop: `1px solid ${c.border}`,
              }}>
                <span>Total TTC</span>
                <span style={{ color: c.green }}>{total.toLocaleString()} XAF</span>
              </div>
            </div>

            <div style={{ marginTop: 16, background: c.greenPale, borderRadius: 10, padding: '10px 14px', fontSize: 12, color: c.green, fontWeight: 500 }}>
              ✓ Annulation gratuite jusqu'à 48h avant le début
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
