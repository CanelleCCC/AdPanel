// AdPanel Admin — Gestion des litiges (5.5)
import React, { useState } from 'react';
import { C, DarkCard, BtnPrimary, BtnGhost, BtnAction, Modal, PriorityBadge, StatusBadge } from '../components/UI';

const disputes = [
  {
    id: 'LIT-041', status: 'open', priority: 'high',
    client: { name: 'Brasseries du Cameroun', email: 'marketing@brasseries.cm' },
    vendor: { name: 'Régie Plus Cameroun', email: 'contact@regieplus.cm' },
    panel: 'Unipôle Axe Mvolyé', amount: 360000,
    subject: 'Panneau non affiché pendant toute la durée réservée',
    date: '11 Avr 2026', lastActivity: '2h',
    messages: [
      { from: 'client', author: 'Brasseries du CM', text: 'Le panneau était éteint pendant 5 jours sur les 30 réservés. Nous demandons un remboursement partiel de 60 000 XAF.', time: '11 Avr 14:32' },
      { from: 'vendor', author: 'Régie Plus', text: 'Une panne électrique a causé l\'interruption. Nous proposons une extension de 5 jours.', time: '11 Avr 16:10' },
      { from: 'admin', author: 'Admin AdPanel', text: 'Nous prenons en charge ce litige. Vérification en cours sur les logs de diffusion.', time: '11 Avr 17:00' },
    ],
  },
  {
    id: 'LIT-039', status: 'open', priority: 'medium',
    client: { name: 'Pierre Atangana', email: 'p.atangana@yahoo.fr' },
    vendor: { name: 'Display Yaoundé', email: 'info@displayyaounde.cm' },
    panel: 'Totem Bvd 20 mai', amount: 101524,
    subject: 'Visuel publicitaire affiché non conforme',
    date: '09 Avr 2026', lastActivity: '1 jour',
    messages: [
      { from: 'client', author: 'Pierre Atangana', text: 'Le visuel affiché était une version non validée. Mon logo était déformé.', time: '09 Avr 10:00' },
      { from: 'vendor', author: 'Display Yaoundé', text: 'Erreur technique. Correction effectuée le lendemain.', time: '09 Avr 12:30' },
    ],
  },
  {
    id: 'LIT-034', status: 'resolved', priority: 'low',
    client: { name: 'Fatima Oumarou', email: 'fatima.o@outlook.com' },
    vendor: { name: 'Cam Affichage SARL', email: 'contact@camaffichage.cm' },
    panel: 'Abribus Melen', amount: 53718,
    subject: 'Demande de remboursement pour annulation tardive',
    date: '05 Avr 2026', lastActivity: '5 jours',
    messages: [
      { from: 'client', author: 'Fatima Oumarou', text: 'Annulation pour déplacement imprévu.', time: '05 Avr 09:00' },
      { from: 'admin', author: 'Admin AdPanel', text: 'Remboursement de 80% accordé. Transaction effectuée.', time: '06 Avr 11:00' },
    ],
  },
];

export default function DisputesPage() {
  const [selected, setSelected] = useState(disputes[0]);
  const [filterStatus, setFilterStatus] = useState('tous');
  const [newMsg, setNewMsg] = useState('');
  const [refundModal, setRefundModal] = useState(false);
  const [refundAmount, setRefundAmount] = useState('');

  const filtered = filterStatus === 'tous' ? disputes : disputes.filter(d => d.status === filterStatus);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 4 }}>Litiges</h1>
          <p style={{ fontSize: 13, color: C.darkMuted }}>
            {disputes.filter(d => d.status === 'open').length} ouverts · {disputes.filter(d => d.status === 'resolved').length} résolus
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { k: 'tous', l: 'Tous' },
            { k: 'open', l: 'En cours' },
            { k: 'resolved', l: 'Résolus' },
          ].map(s => (
            <button key={s.k} onClick={() => setFilterStatus(s.k)} style={{
              padding: '7px 14px', borderRadius: 8, fontSize: 12,
              border: `1px solid ${filterStatus === s.k ? C.g600 : C.darkBorder2}`,
              background: filterStatus === s.k ? C.g800bg : 'transparent',
              color: filterStatus === s.k ? C.g300 : C.darkMuted,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            }}>{s.l}</button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 18, height: 'calc(100vh - 200px)', minHeight: 500 }}>
        {/* List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto' }}>
          {filtered.map(d => (
            <div
              key={d.id} onClick={() => setSelected(d)}
              style={{
                background: selected?.id === d.id ? C.g800bg : C.darkCard,
                border: `1.5px solid ${selected?.id === d.id ? C.g600 : C.darkBorder}`,
                borderRadius: 13, padding: '14px 16px', cursor: 'pointer', transition: 'all .15s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <code style={{ fontSize: 11, color: C.darkMuted, background: C.darkEl, padding: '2px 8px', borderRadius: 5 }}>#{d.id}</code>
                <div style={{ display: 'flex', gap: 5 }}>
                  <PriorityBadge priority={d.priority} />
                </div>
              </div>
              <div style={{ fontWeight: 600, fontSize: 13, color: '#fff', marginBottom: 4, lineHeight: 1.35 }}>{d.subject}</div>
              <div style={{ fontSize: 11, color: C.darkMuted, marginBottom: 5 }}>📍 {d.panel}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: C.darkHint }}>
                <span>{d.client.name}</span>
                <StatusBadge status={d.status} />
              </div>
            </div>
          ))}
        </div>

        {/* Detail */}
        {selected && (
          <DarkCard pad="0" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            {/* Header */}
            <div style={{ padding: '18px 22px', borderBottom: `1px solid ${C.darkBorder}`, flexShrink: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <div>
                  <div style={{ display: 'flex', gap: 7, marginBottom: 7, flexWrap: 'wrap' }}>
                    <code style={{ fontSize: 12, color: C.darkMuted, background: C.darkEl, padding: '2px 8px', borderRadius: 5 }}>#{selected.id}</code>
                    <PriorityBadge priority={selected.priority} />
                    <StatusBadge status={selected.status} />
                  </div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 4 }}>{selected.subject}</h3>
                  <p style={{ fontSize: 12, color: C.darkMuted }}>📍 {selected.panel} · {selected.date}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, color: C.g300 }}>{selected.amount.toLocaleString()} XAF</div>
                  <div style={{ fontSize: 11, color: C.darkMuted }}>Montant transaction</div>
                </div>
              </div>

              {/* Parties */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 32px 1fr', gap: 8, alignItems: 'center' }}>
                <div style={{ background: C.b100bg, borderRadius: 9, padding: '10px 14px' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#64B5F6', marginBottom: 3, textTransform: 'uppercase', letterSpacing: '.06em' }}>Client</div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: '#fff' }}>{selected.client.name}</div>
                  <div style={{ fontSize: 11, color: C.darkMuted }}>{selected.client.email}</div>
                </div>
                <div style={{ textAlign: 'center', fontSize: 16, color: C.darkMuted }}>⚡</div>
                <div style={{ background: C.o100bg, borderRadius: 9, padding: '10px 14px' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: C.o400, marginBottom: 3, textTransform: 'uppercase', letterSpacing: '.06em' }}>Vendeur</div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: '#fff' }}>{selected.vendor.name}</div>
                  <div style={{ fontSize: 11, color: C.darkMuted }}>{selected.vendor.email}</div>
                </div>
              </div>
            </div>

            {/* Messages tripartite */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.darkHint, textTransform: 'uppercase', letterSpacing: '.06em', textAlign: 'center', marginBottom: 4 }}>
                — Messagerie de médiation —
              </div>
              {selected.messages.map((msg, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.from === 'admin' ? 'center' : msg.from === 'client' ? 'flex-start' : 'flex-end' }}>
                  {msg.from === 'admin' ? (
                    <div style={{ background: C.g800bg, border: `1px solid ${C.g600}44`, borderRadius: 12, padding: '10px 16px', maxWidth: '80%', textAlign: 'center' }}>
                      <div style={{ fontSize: 10, color: C.g300, fontWeight: 700, marginBottom: 4 }}>🛡️ {msg.author} · {msg.time}</div>
                      <div style={{ fontSize: 13, color: '#fff' }}>{msg.text}</div>
                    </div>
                  ) : (
                    <div style={{ maxWidth: '68%' }}>
                      <div style={{ fontSize: 10, color: C.darkHint, marginBottom: 3, textAlign: msg.from === 'client' ? 'left' : 'right' }}>
                        {msg.author} · {msg.time}
                      </div>
                      <div style={{
                        background: msg.from === 'client' ? C.b100bg : C.o100bg,
                        color: '#fff', borderRadius: 12, padding: '10px 14px', fontSize: 13, lineHeight: 1.5,
                        borderTopLeftRadius: msg.from === 'client' ? 3 : 12,
                        borderTopRightRadius: msg.from === 'vendor' ? 3 : 12,
                      }}>
                        {msg.text}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Actions + Composer */}
            <div style={{ padding: '14px 22px', borderTop: `1px solid ${C.darkBorder}`, flexShrink: 0 }}>
              <div style={{ display: 'flex', gap: 7, marginBottom: 12, flexWrap: 'wrap' }}>
                <BtnAction variant="blue" onClick={() => setRefundModal(true)}>💰 Rembourser</BtnAction>
                <BtnAction variant="orange">❌ Annuler réservation</BtnAction>
                <BtnAction variant="green">✅ Marquer résolu</BtnAction>
                <BtnAction variant="red">⚠️ Sanctionner</BtnAction>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 8, background: C.darkEl, border: `1px solid ${C.darkBorder2}`, borderRadius: 10, padding: '8px 12px' }}>
                  <div style={{ width: 22, height: 22, background: C.g600, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#fff', fontWeight: 800, flexShrink: 0 }}>A</div>
                  <textarea
                    value={newMsg} onChange={e => setNewMsg(e.target.value)}
                    placeholder="Message de médiation visible par les deux parties..."
                    rows={2}
                    style={{ flex: 1, border: 'none', outline: 'none', resize: 'none', fontSize: 13, color: '#fff', fontFamily: "'DM Sans', sans-serif", background: 'transparent' }}
                  />
                </div>
                <BtnPrimary onClick={() => setNewMsg('')} style={{ alignSelf: 'flex-end' }}>Envoyer</BtnPrimary>
              </div>
            </div>
          </DarkCard>
        )}
      </div>

      {/* Refund modal */}
      <Modal show={refundModal} onClose={() => setRefundModal(false)} title="Rembourser le client" width={420}>
        <div style={{ textAlign: 'center', fontSize: 36, marginBottom: 14 }}>💰</div>
        <p style={{ fontSize: 13, color: C.darkMuted, textAlign: 'center', marginBottom: 24 }}>
          Litige #{selected?.id} · Transaction de {selected?.amount.toLocaleString()} XAF
        </p>
        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 11, fontWeight: 700, color: C.darkHint, display: 'block', marginBottom: 7, textTransform: 'uppercase', letterSpacing: '.07em' }}>Montant (XAF)</label>
          <input
            type="number" value={refundAmount} onChange={e => setRefundAmount(e.target.value)}
            placeholder="Ex: 60000"
            style={{ width: '100%', background: C.darkEl, border: `1px solid ${C.darkBorder2}`, borderRadius: 9, padding: '10px 12px', fontSize: 14, color: '#fff', outline: 'none', fontFamily: "'DM Sans', sans-serif" }}
          />
        </div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
          {[25, 50, 75, 100].map(pct => (
            <button key={pct} onClick={() => setRefundAmount(Math.round((selected?.amount || 0) * pct / 100).toString())} style={{
              flex: 1, padding: '7px', borderRadius: 8, border: `1px solid ${C.darkBorder2}`,
              background: 'transparent', fontSize: 12, color: C.darkMuted, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            }}>{pct}%</button>
          ))}
        </div>
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 11, fontWeight: 700, color: C.darkHint, display: 'block', marginBottom: 7, textTransform: 'uppercase', letterSpacing: '.07em' }}>Méthode</label>
          <select style={{ width: '100%', background: C.darkEl, border: `1px solid ${C.darkBorder2}`, borderRadius: 9, padding: '10px 12px', fontSize: 13, color: '#fff', fontFamily: "'DM Sans', sans-serif", outline: 'none' }}>
            <option>MTN Mobile Money</option>
            <option>Crédit compte AdPanel</option>
            <option>Virement bancaire</option>
          </select>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <BtnGhost onClick={() => setRefundModal(false)} style={{ flex: 1 }}>Annuler</BtnGhost>
          <BtnPrimary onClick={() => setRefundModal(false)} style={{ flex: 2 }}>Confirmer le remboursement</BtnPrimary>
        </div>
      </Modal>
    </div>
  );
}
