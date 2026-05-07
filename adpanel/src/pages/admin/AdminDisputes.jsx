// AdPanel — Admin Gestion des Litiges (5.5)
import React, { useState } from 'react';

const c = {
  green: '#1A6B3A', greenPale: '#E8F5EE',
  orange: '#E8630A', orangePale: '#FFF3E8',
  gold: '#C49A00', goldPale: '#FFF9E0',
  ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
};

const disputes = [
  {
    id: 'LIT-041', status: 'open', priority: 'high',
    client: { name: 'Brasseries du Cameroun', email: 'marketing@brasseries.cm' },
    vendor: { name: 'Régie Plus Cameroun', email: 'contact@regieplus.cm' },
    panel: 'Unipôle Axe Mvolyé', amount: 360000,
    subject: 'Panneau non affiché pendant toute la durée réservée',
    date: '11 Avr 2026', lastActivity: 'Il y a 2h',
    messages: [
      { from: 'client', author: 'Brasseries du CM', text: 'Le panneau était éteint pendant 5 jours sur les 30 réservés. Nous demandons un remboursement partiel de 60 000 XAF.', time: '11 Avr 14:32' },
      { from: 'vendor', author: 'Régie Plus', text: 'Une panne électrique a causé l\'interruption. Nous pouvons offrir une extension gratuite de 5 jours.', time: '11 Avr 16:10' },
      { from: 'admin', author: 'Admin AdPanel', text: 'Nous prenons en charge ce litige. Une vérification est en cours.', time: '11 Avr 17:00' },
    ],
  },
  {
    id: 'LIT-039', status: 'open', priority: 'medium',
    client: { name: 'Pierre Atangana', email: 'p.atangana@yahoo.fr' },
    vendor: { name: 'Display Yaoundé', email: 'info@displayyaounde.cm' },
    panel: 'Totem Bvd 20 mai', amount: 101524,
    subject: 'Visuel publicitaire affiché non conforme à celui envoyé',
    date: '09 Avr 2026', lastActivity: 'Il y a 1 jour',
    messages: [
      { from: 'client', author: 'Pierre Atangana', text: 'Le visuel affiché était une version non validée. Mon logo était déformé.', time: '09 Avr 10:00' },
      { from: 'vendor', author: 'Display Yaoundé', text: 'Il s\'agit d\'une erreur technique. Nous allons corriger immédiatement.', time: '09 Avr 12:30' },
    ],
  },
  {
    id: 'LIT-034', status: 'resolved', priority: 'low',
    client: { name: 'Fatima Oumarou', email: 'fatima.o@outlook.com' },
    vendor: { name: 'Cam Affichage SARL', email: 'contact@camaffichage.cm' },
    panel: 'Abribus Melen', amount: 53718,
    subject: 'Demande de remboursement pour annulation tardive',
    date: '05 Avr 2026', lastActivity: 'Il y a 5 jours',
    messages: [
      { from: 'client', author: 'Fatima Oumarou', text: 'Je dois annuler ma réservation pour cause de déplacement imprévu.', time: '05 Avr 09:00' },
      { from: 'admin', author: 'Admin AdPanel', text: 'Remboursement de 80% accordé conformément à la politique d\'annulation. Transaction effectuée.', time: '06 Avr 11:00' },
    ],
  },
];

const priorityLabel = { high: { label: 'Urgent', bg: '#FEECEC', color: '#C0392B' }, medium: { label: 'Modéré', bg: c.orangePale, color: c.orange }, low: { label: 'Faible', bg: c.greenPale, color: c.green } };
const statusLabel = { open: { label: 'En cours', bg: c.orangePale, color: c.orange }, resolved: { label: 'Résolu', bg: c.greenPale, color: c.green }, pending: { label: 'En attente', bg: '#FFF9E0', color: c.gold } };

export default function AdminDisputes() {
  const [selected, setSelected] = useState(disputes[0]);
  const [newMsg, setNewMsg] = useState('');
  const [filterStatus, setFilterStatus] = useState('tous');
  const [refundModal, setRefundModal] = useState(false);
  const [refundAmount, setRefundAmount] = useState('');

  const filtered = filterStatus === 'tous' ? disputes : disputes.filter(d => d.status === filterStatus);

  const handleSendMsg = () => {
    if (!newMsg.trim()) return;
    setNewMsg('');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: c.ink, marginBottom: 4 }}>Gestion des litiges</h1>
          <p style={{ fontSize: 14, color: c.muted }}>
            {disputes.filter(d => d.status === 'open').length} litiges ouverts ·{' '}
            {disputes.filter(d => d.status === 'resolved').length} résolus
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['tous', 'open', 'resolved'].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)} style={{
              padding: '7px 14px', borderRadius: 8, fontSize: 12,
              border: `1px solid ${filterStatus === s ? c.green : c.border}`,
              background: filterStatus === s ? c.greenPale : 'transparent',
              color: filterStatus === s ? c.green : c.muted, cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif",
            }}>
              {s === 'tous' ? 'Tous' : s === 'open' ? 'En cours' : 'Résolus'}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20, height: 'calc(100vh - 220px)' }}>
        {/* List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto' }}>
          {filtered.map(d => {
            const p = priorityLabel[d.priority];
            const s = statusLabel[d.status];
            return (
              <div
                key={d.id}
                onClick={() => setSelected(d)}
                style={{
                  background: selected?.id === d.id ? c.greenPale : c.white,
                  border: `1.5px solid ${selected?.id === d.id ? c.green : c.border}`,
                  borderRadius: 14, padding: '14px 16px', cursor: 'pointer',
                  transition: 'all .15s',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <code style={{ fontSize: 11, color: c.muted, background: c.offwhite, padding: '2px 8px', borderRadius: 6 }}>#{d.id}</code>
                  <div style={{ display: 'flex', gap: 5 }}>
                    <span style={{ background: p.bg, color: p.color, fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 10 }}>{p.label}</span>
                    <span style={{ background: s.bg, color: s.color, fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 10 }}>{s.label}</span>
                  </div>
                </div>
                <div style={{ fontWeight: 600, fontSize: 13, color: c.ink, marginBottom: 4, lineHeight: 1.3 }}>{d.subject}</div>
                <div style={{ fontSize: 11, color: c.muted, marginBottom: 4 }}>📍 {d.panel}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: c.muted }}>
                  <span>{d.client.name}</span>
                  <span>{d.lastActivity}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail panel */}
        {selected && (
          <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {/* Header */}
            <div style={{ padding: '18px 22px', borderBottom: `1px solid ${c.border}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                    <code style={{ fontSize: 12, color: c.muted, background: c.offwhite, padding: '2px 8px', borderRadius: 6 }}>#{selected.id}</code>
                    <span style={{ background: priorityLabel[selected.priority].bg, color: priorityLabel[selected.priority].color, fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 10 }}>
                      {priorityLabel[selected.priority].label}
                    </span>
                    <span style={{ background: statusLabel[selected.status].bg, color: statusLabel[selected.status].color, fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 10 }}>
                      {statusLabel[selected.status].label}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 800, color: c.ink }}>{selected.subject}</h3>
                  <p style={{ fontSize: 12, color: c.muted, marginTop: 4 }}>📍 {selected.panel} · {selected.date}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, color: c.green }}>{selected.amount.toLocaleString()} XAF</div>
                  <div style={{ fontSize: 11, color: c.muted }}>Montant de la transaction</div>
                </div>
              </div>

              {/* Parties */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 10, marginTop: 16, alignItems: 'center' }}>
                {[
                  { label: 'Client', ...selected.client, color: '#185FA5', bg: '#E6F1FB' },
                  null,
                  { label: 'Vendeur', ...selected.vendor, color: c.orange, bg: c.orangePale },
                ].map((party, i) => party ? (
                  <div key={i} style={{ background: party.bg, borderRadius: 10, padding: '10px 14px' }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: party.color, textTransform: 'uppercase', marginBottom: 3 }}>{party.label}</div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: c.ink }}>{party.name}</div>
                    <div style={{ fontSize: 11, color: c.muted }}>{party.email}</div>
                  </div>
                ) : (
                  <div key={i} style={{ textAlign: 'center', fontSize: 18, color: c.muted }}>⚡</div>
                ))}
              </div>
            </div>

            {/* Messages tripartite */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '.06em', textAlign: 'center' }}>
                — Messagerie de médiation —
              </div>
              {selected.messages.map((msg, i) => (
                <div key={i} style={{
                  display: 'flex', flexDirection: 'column',
                  alignItems: msg.from === 'admin' ? 'center' : msg.from === 'client' ? 'flex-start' : 'flex-end',
                }}>
                  {msg.from === 'admin' ? (
                    <div style={{ background: c.greenPale, border: `1px solid #A5D4B8`, borderRadius: 12, padding: '10px 16px', maxWidth: '80%', textAlign: 'center' }}>
                      <div style={{ fontSize: 10, color: c.green, fontWeight: 700, marginBottom: 4 }}>🛡️ {msg.author} · {msg.time}</div>
                      <div style={{ fontSize: 13, color: c.ink }}>{msg.text}</div>
                    </div>
                  ) : (
                    <div style={{ maxWidth: '70%' }}>
                      <div style={{ fontSize: 10, color: c.muted, marginBottom: 3, textAlign: msg.from === 'client' ? 'left' : 'right' }}>
                        {msg.author} · {msg.time}
                      </div>
                      <div style={{
                        background: msg.from === 'client' ? '#E6F1FB' : c.orangePale,
                        color: c.ink, borderRadius: 12, padding: '10px 14px', fontSize: 13, lineHeight: 1.5,
                        borderTopLeftRadius: msg.from === 'client' ? 4 : 12,
                        borderTopRightRadius: msg.from === 'vendor' ? 4 : 12,
                      }}>
                        {msg.text}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Admin message input + actions */}
            <div style={{ padding: '14px 22px', borderTop: `1px solid ${c.border}` }}>
              {/* Quick actions */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
                <button
                  onClick={() => setRefundModal(true)}
                  style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: '#E6F1FB', color: '#185FA5', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                  💰 Rembourser client
                </button>
                <button style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: c.orangePale, color: c.orange, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                  ❌ Annuler la réservation
                </button>
                <button style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: c.greenPale, color: c.green, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
                  ✅ Marquer comme résolu
                </button>
                <button style={{ padding: '6px 12px', borderRadius: 8, border: `1px solid ${c.border}`, background: 'transparent', color: c.muted, fontSize: 12, cursor: 'pointer' }}>
                  ⚠️ Sanctionner un utilisateur
                </button>
              </div>

              {/* Message composer */}
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 8, border: `1.5px solid ${c.border}`, borderRadius: 12, padding: '8px 12px' }}>
                  <div style={{ width: 24, height: 24, background: c.green, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#fff', fontWeight: 700, flexShrink: 0 }}>A</div>
                  <textarea
                    value={newMsg} onChange={e => setNewMsg(e.target.value)}
                    placeholder="Écrire un message de médiation visible par les deux parties..."
                    rows={2}
                    style={{ flex: 1, border: 'none', outline: 'none', resize: 'none', fontSize: 13, color: c.ink, fontFamily: "'DM Sans', sans-serif", background: 'transparent' }}
                  />
                </div>
                <button onClick={handleSendMsg} style={{
                  background: c.green, color: '#fff', border: 'none', borderRadius: 10, padding: '0 16px',
                  fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                }}>Envoyer</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Refund modal */}
      {refundModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={e => { if (e.target === e.currentTarget) setRefundModal(false); }}>
          <div style={{ background: c.white, borderRadius: 20, padding: 32, width: 420 }}>
            <div style={{ fontSize: 36, textAlign: 'center', marginBottom: 16 }}>💰</div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, textAlign: 'center', color: c.ink, marginBottom: 6 }}>
              Rembourser le client
            </h3>
            <p style={{ fontSize: 13, color: c.muted, textAlign: 'center', marginBottom: 24 }}>
              Litige #{selected?.id} · Transaction de {selected?.amount.toLocaleString()} XAF
            </p>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 8 }}>Montant à rembourser (XAF)</label>
              <input
                type="number" value={refundAmount} onChange={e => setRefundAmount(e.target.value)}
                placeholder="Ex: 60000"
                style={{ width: '100%', border: `1.5px solid ${c.border}`, borderRadius: 10, padding: '11px 14px', fontSize: 14, color: c.ink, outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
              />
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              {[25, 50, 75, 100].map(pct => (
                <button
                  key={pct}
                  onClick={() => setRefundAmount(Math.round((selected?.amount || 0) * pct / 100).toString())}
                  style={{ flex: 1, padding: '7px', borderRadius: 8, border: `1px solid ${c.border}`, background: 'transparent', fontSize: 12, color: c.muted, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}
                >{pct}%</button>
              ))}
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 8 }}>Méthode de remboursement</label>
              <select style={{ width: '100%', border: `1.5px solid ${c.border}`, borderRadius: 10, padding: '10px 12px', fontSize: 13, color: c.ink, fontFamily: "'DM Sans', sans-serif", outline: 'none' }}>
                <option>MTN Mobile Money (6XX XXX XXX)</option>
                <option>Crédit compte AdPanel</option>
                <option>Virement bancaire</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setRefundModal(false)} style={{ flex: 1, background: 'transparent', border: `1px solid ${c.border}`, padding: '11px', borderRadius: 9, cursor: 'pointer', color: c.muted, fontFamily: "'DM Sans', sans-serif" }}>Annuler</button>
              <button onClick={() => setRefundModal(false)} style={{ flex: 2, background: c.green, color: '#fff', border: 'none', padding: '11px', borderRadius: 9, fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                Confirmer le remboursement
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
