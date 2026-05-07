// AdPanel Admin — Gestion des utilisateurs (5.1)
import React, { useState } from 'react';
import { C, StatusBadge, BtnPrimary, BtnGhost, BtnAction, DarkCard, Modal, Avatar, DarkInput } from '../components/UI';

const users = [
  { id: 1, name: 'Cam Affichage SARL', email: 'contact@camaffichage.cm', phone: '+237 677 123 456', type: 'vendeur', status: 'pending', joined: '10 Avr 2026', docs: true, panels: 12, revenue: 1240000 },
  { id: 2, name: 'Jean-Claude Mbarga', email: 'jc.mbarga@gmail.com', phone: '+237 699 234 567', type: 'client', status: 'active', joined: '08 Avr 2026', docs: false, orders: 7, spent: 843000 },
  { id: 3, name: 'Régie Plus Cameroun', email: 'admin@regieplus.cm', phone: '+237 655 345 678', type: 'vendeur', status: 'pending', joined: '09 Avr 2026', docs: true, panels: 5, revenue: 0 },
  { id: 4, name: 'Fatima Oumarou', email: 'fatima.o@outlook.com', phone: '+237 677 456 789', type: 'client', status: 'active', joined: '05 Avr 2026', docs: false, orders: 2, spent: 215000 },
  { id: 5, name: 'Display Yaoundé', email: 'info@displayyaounde.cm', phone: '+237 699 567 890', type: 'vendeur', status: 'suspended', joined: '01 Mar 2026', docs: true, panels: 3, revenue: 450000 },
  { id: 6, name: 'Pierre Atangana', email: 'p.atangana@yahoo.fr', phone: '+237 655 678 901', type: 'client', status: 'active', joined: '28 Mar 2026', docs: false, orders: 4, spent: 512000 },
  { id: 7, name: 'Médias Douala SARL', email: 'contact@mediasdla.cm', phone: '+237 677 789 012', type: 'vendeur', status: 'active', joined: '15 Fév 2026', docs: true, panels: 8, revenue: 980000 },
];

export default function UsersPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('tous');
  const [statusFilter, setStatusFilter] = useState('tous');
  const [profileUser, setProfileUser] = useState(null);
  const [actionModal, setActionModal] = useState(null);
  const [motif, setMotif] = useState('');

  const pending = users.filter(u => u.type === 'vendeur' && u.status === 'pending');

  const filtered = users.filter(u => {
    const s = search.toLowerCase();
    return (
      (u.name.toLowerCase().includes(s) || u.email.toLowerCase().includes(s)) &&
      (typeFilter === 'tous' || u.type === typeFilter) &&
      (statusFilter === 'tous' || u.status === statusFilter)
    );
  });

  const TypeBadge = ({ type }) => (
    <span style={{
      background: type === 'vendeur' ? C.o100bg : C.b100bg,
      color: type === 'vendeur' ? C.o400 : '#64B5F6',
      fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 12,
    }}>
      {type === 'vendeur' ? '🏗️ Vendeur' : '📢 Annonceur'}
    </span>
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 4 }}>Utilisateurs</h1>
          <p style={{ fontSize: 13, color: C.darkMuted }}>{users.length} inscrits · {pending.length} vendeurs à valider</p>
        </div>
        <BtnPrimary>+ Créer un compte</BtnPrimary>
      </div>

      {/* Pending alert */}
      {pending.length > 0 && (
        <div style={{ background: C.y100bg, border: `1px solid ${C.y500}44`, borderRadius: 12, padding: '14px 18px', marginBottom: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ fontSize: 20 }}>⏳</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: '#fff' }}>{pending.length} vendeurs attendent la validation de leurs documents</div>
            <div style={{ fontSize: 12, color: C.darkMuted, marginTop: 2 }}>{pending.map(v => v.name).join(' · ')}</div>
          </div>
          <button onClick={() => setStatusFilter('pending')} style={{ background: C.y500, color: '#000', border: 'none', padding: '8px 16px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
            Traiter →
          </button>
        </div>
      )}

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 18, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: 220, display: 'flex', alignItems: 'center', gap: 8, background: C.darkCard, border: `1px solid ${C.darkBorder2}`, borderRadius: 9, padding: '8px 14px' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={C.darkHint} strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Nom, email..." style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: 13, color: '#fff', flex: 1, fontFamily: "'DM Sans', sans-serif" }} />
        </div>
        {[
          { val: typeFilter, set: setTypeFilter, opts: ['tous', 'client', 'vendeur'], labels: ['Tous types', 'Annonceurs', 'Vendeurs'] },
          { val: statusFilter, set: setStatusFilter, opts: ['tous', 'active', 'pending', 'suspended', 'banned'], labels: ['Tous statuts', 'Actifs', 'En attente', 'Suspendus', 'Bannis'] },
        ].map((f, i) => (
          <select key={i} value={f.val} onChange={e => f.set(e.target.value)} style={{
            background: C.darkCard, border: `1px solid ${C.darkBorder2}`, borderRadius: 9,
            padding: '8px 14px', fontSize: 13, color: '#fff', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
          }}>
            {f.opts.map((o, j) => <option key={o} value={o}>{f.labels[j]}</option>)}
          </select>
        ))}
        <span style={{ fontSize: 12, color: C.darkHint }}>{filtered.length} résultat(s)</span>
      </div>

      {/* Table */}
      <DarkCard pad="0" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: C.darkEl }}>
              {['Utilisateur', 'Type', 'Statut', 'Inscription', 'Activité', 'Docs', 'Actions'].map(h => (
                <th key={h} style={{ padding: '11px 16px', textAlign: 'left', fontSize: 10, fontWeight: 700, color: C.darkHint, textTransform: 'uppercase', letterSpacing: '.08em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(user => (
              <tr key={user.id} style={{ borderTop: `1px solid ${C.darkBorder}`, transition: 'background .12s' }}
                onMouseEnter={e => e.currentTarget.style.background = C.darkEl}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '13px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar name={user.name} size={34} color={user.type === 'vendeur' ? C.o500 : C.g600} />
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13, color: '#fff' }}>{user.name}</div>
                      <div style={{ fontSize: 11, color: C.darkMuted }}>{user.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '13px 16px' }}><TypeBadge type={user.type} /></td>
                <td style={{ padding: '13px 16px' }}><StatusBadge status={user.status} /></td>
                <td style={{ padding: '13px 16px', fontSize: 12, color: C.darkMuted }}>{user.joined}</td>
                <td style={{ padding: '13px 16px', fontSize: 12, color: C.darkMuted }}>
                  {user.type === 'vendeur'
                    ? <><span style={{ color: '#fff', fontWeight: 600 }}>{user.panels}</span> panneaux<br /><span style={{ color: C.g300 }}>{user.revenue.toLocaleString()} XAF</span></>
                    : <><span style={{ color: '#fff', fontWeight: 600 }}>{user.orders}</span> commandes<br /><span style={{ color: C.g300 }}>{user.spent.toLocaleString()} XAF</span></>}
                </td>
                <td style={{ padding: '13px 16px' }}>
                  {user.type === 'vendeur'
                    ? <span style={{ fontSize: 12, fontWeight: 700, color: user.docs ? C.g300 : C.r500 }}>{user.docs ? '✓ Fournis' : '✗ Manquants'}</span>
                    : <span style={{ fontSize: 11, color: C.darkHint }}>N/A</span>}
                </td>
                <td style={{ padding: '13px 16px' }}>
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                    <BtnAction onClick={() => setProfileUser(user)} variant="gray">👁️</BtnAction>
                    {user.status === 'pending' && user.type === 'vendeur' && (
                      <BtnAction onClick={() => setActionModal({ user, type: 'validate' })} variant="green">✓ Valider</BtnAction>
                    )}
                    {user.status === 'active' && (
                      <BtnAction onClick={() => setActionModal({ user, type: 'suspend' })} variant="orange">⏸</BtnAction>
                    )}
                    {user.status !== 'banned' && (
                      <BtnAction onClick={() => setActionModal({ user, type: 'ban' })} variant="red">🚫</BtnAction>
                    )}
                    <BtnAction onClick={() => setActionModal({ user, type: 'reset' })} variant="gray">🔑</BtnAction>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </DarkCard>

      {/* Profile modal */}
      <Modal show={!!profileUser} onClose={() => setProfileUser(null)} title="Profil complet" width={500}>
        {profileUser && (
          <>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', background: C.darkEl, borderRadius: 12, padding: '16px', marginBottom: 20 }}>
              <Avatar name={profileUser.name} size={48} color={profileUser.type === 'vendeur' ? C.o500 : C.g600} />
              <div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 17, fontWeight: 800, color: '#fff' }}>{profileUser.name}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                  <StatusBadge status={profileUser.status} />
                </div>
              </div>
            </div>
            {[
              { l: 'Email', v: profileUser.email },
              { l: 'Téléphone', v: profileUser.phone },
              { l: 'Inscription', v: profileUser.joined },
              { l: 'Documents', v: profileUser.docs ? '✓ Fournis' : '✗ Non fournis' },
              profileUser.type === 'vendeur' ? { l: 'Panneaux', v: `${profileUser.panels} actifs` } : { l: 'Commandes', v: profileUser.orders },
            ].map(row => (
              <div key={row.l} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${C.darkBorder}`, fontSize: 13 }}>
                <span style={{ color: C.darkMuted }}>{row.l}</span>
                <span style={{ color: '#fff', fontWeight: 500 }}>{row.v}</span>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              {profileUser.status === 'pending' && profileUser.type === 'vendeur' && (
                <BtnPrimary onClick={() => { setProfileUser(null); setActionModal({ user: profileUser, type: 'validate' }); }} fullWidth>✓ Valider le compte</BtnPrimary>
              )}
              <BtnGhost onClick={() => setProfileUser(null)} style={{ flex: 1 }}>Fermer</BtnGhost>
            </div>
          </>
        )}
      </Modal>

      {/* Action modal */}
      <Modal show={!!actionModal} onClose={() => { setActionModal(null); setMotif(''); }} title={
        actionModal?.type === 'validate' ? 'Valider le compte' :
        actionModal?.type === 'ban' ? 'Bannir l\'utilisateur' :
        actionModal?.type === 'reset' ? 'Réinitialiser le mot de passe' : 'Suspendre l\'utilisateur'
      } width={440}>
        {actionModal && (
          <>
            <div style={{ textAlign: 'center', fontSize: 40, marginBottom: 14 }}>
              {actionModal.type === 'validate' ? '✅' : actionModal.type === 'ban' ? '🚫' : actionModal.type === 'reset' ? '🔑' : '⏸'}
            </div>
            <p style={{ fontSize: 13, color: C.darkMuted, textAlign: 'center', marginBottom: 24, lineHeight: 1.6 }}>
              {actionModal.type === 'validate' ? `Activer le compte de ${actionModal.user.name} après vérification des documents.` :
               actionModal.type === 'reset' ? `Envoyer un lien de réinitialisation à ${actionModal.user.email}.` :
               `Cette action affectera le compte de ${actionModal.user.name}.`}
            </p>
            {(actionModal.type === 'suspend' || actionModal.type === 'ban') && (
              <DarkInput label="Motif (obligatoire)" placeholder="Décrivez la raison..." value={motif} onChange={e => setMotif(e.target.value)} rows={3} />
            )}
            <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
              <BtnGhost onClick={() => { setActionModal(null); setMotif(''); }} style={{ flex: 1 }}>Annuler</BtnGhost>
              <button onClick={() => { setActionModal(null); setMotif(''); }} style={{
                flex: 2, border: 'none', padding: '12px', borderRadius: 9, fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", fontSize: 14,
                background: actionModal.type === 'validate' ? C.g600 : actionModal.type === 'ban' ? C.r500 : C.o500, color: '#fff',
              }}>
                {actionModal.type === 'validate' ? 'Confirmer la validation' : actionModal.type === 'ban' ? 'Confirmer le bannissement' : actionModal.type === 'reset' ? 'Envoyer le lien' : 'Confirmer la suspension'}
              </button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
