// AdPanel — Admin Gestion des Utilisateurs (5.1)
import React, { useState } from 'react';

const c = {
  green: '#1A6B3A', greenPale: '#E8F5EE',
  orange: '#E8630A', orangePale: '#FFF3E8',
  ink: '#0F1A12', muted: '#5A6B5E', border: '#D4E0D8',
  white: '#FFFFFF', offwhite: '#F7FAF8',
};

const users = [
  { id: 1, name: 'Cam Affichage SARL', email: 'contact@camaffichage.cm', phone: '+237 677 123 456', type: 'vendeur', status: 'pending', joined: '10 Avr 2026', docs: true, panels: 12, revenue: 1240000 },
  { id: 2, name: 'Jean-Claude Mbarga', email: 'jc.mbarga@gmail.com', phone: '+237 699 234 567', type: 'client', status: 'active', joined: '08 Avr 2026', docs: false, orders: 7, spent: 843000 },
  { id: 3, name: 'Régie Plus Cameroun', email: 'admin@regieplus.cm', phone: '+237 655 345 678', type: 'vendeur', status: 'pending', joined: '09 Avr 2026', docs: true, panels: 5, revenue: 0 },
  { id: 4, name: 'Fatima Oumarou', email: 'fatima.o@outlook.com', phone: '+237 677 456 789', type: 'client', status: 'active', joined: '05 Avr 2026', docs: false, orders: 2, spent: 215000 },
  { id: 5, name: 'Display Yaounde', email: 'info@displayyaounde.cm', phone: '+237 699 567 890', type: 'vendeur', status: 'suspended', joined: '01 Mar 2026', docs: true, panels: 3, revenue: 450000 },
  { id: 6, name: 'Pierre Atangana', email: 'p.atangana@yahoo.fr', phone: '+237 655 678 901', type: 'client', status: 'active', joined: '28 Mar 2026', docs: false, orders: 4, spent: 512000 },
  { id: 7, name: 'Médias Douala SARL', email: 'contact@mediasdla.cm', phone: '+237 677 789 012', type: 'vendeur', status: 'active', joined: '15 Fév 2026', docs: true, panels: 8, revenue: 980000 },
];

const StatusBadge = ({ status }) => {
  const map = {
    active: { bg: c.greenPale, color: c.green, label: 'Actif' },
    pending: { bg: '#FFF9E0', color: '#C49A00', label: 'En attente' },
    suspended: { bg: c.orangePale, color: c.orange, label: 'Suspendu' },
    banned: { bg: '#FEECEC', color: '#C0392B', label: 'Banni' },
  };
  const s = map[status] || map.active;
  return <span style={{ background: s.bg, color: s.color, fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 12 }}>{s.label}</span>;
};

const TypeBadge = ({ type }) => (
  <span style={{
    background: type === 'vendeur' ? c.orangePale : '#E6F1FB',
    color: type === 'vendeur' ? c.orange : '#185FA5',
    fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 12,
  }}>
    {type === 'vendeur' ? '🏗️ Vendeur' : '📢 Annonceur'}
  </span>
);

export default function AdminUsers() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('tous');
  const [filterStatus, setFilterStatus] = useState('tous');
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionModal, setActionModal] = useState(null); // { user, type: 'suspend'|'ban'|'validate'|'reset' }
  const [motif, setMotif] = useState('');

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === 'tous' || u.type === filterType;
    const matchStatus = filterStatus === 'tous' || u.status === filterStatus;
    return matchSearch && matchType && matchStatus;
  });

  const pendingVendors = users.filter(u => u.type === 'vendeur' && u.status === 'pending');

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: c.ink, marginBottom: 4 }}>Gestion des utilisateurs</h1>
          <p style={{ fontSize: 14, color: c.muted }}>{users.length} utilisateurs inscrits · {pendingVendors.length} vendeurs en attente de validation</p>
        </div>
        <button style={{
          background: c.green, color: '#fff', border: 'none', padding: '10px 20px',
          borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
        }}>+ Créer un compte</button>
      </div>

      {/* Pending vendors alert */}
      {pendingVendors.length > 0 && (
        <div style={{
          background: '#FFF9E0', border: '1px solid #E8D084', borderRadius: 12,
          padding: '14px 20px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <span style={{ fontSize: 20 }}>⏳</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: c.ink }}>
              {pendingVendors.length} vendeurs en attente de validation de documents
            </div>
            <div style={{ fontSize: 12, color: c.muted, marginTop: 2 }}>
              {pendingVendors.map(v => v.name).join(', ')}
            </div>
          </div>
          <button
            onClick={() => setFilterStatus('pending')}
            style={{ background: '#C49A00', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}
          >
            Traiter maintenant →
          </button>
        </div>
      )}

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 240, background: c.white, border: `1px solid ${c.border}`, borderRadius: 9, padding: '8px 14px' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={c.muted} strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un utilisateur..." style={{ border: 'none', outline: 'none', fontSize: 13, color: c.ink, flex: 1, fontFamily: "'DM Sans', sans-serif" }} />
        </div>
        {[
          { label: 'Type', options: ['tous', 'client', 'vendeur'], val: filterType, set: setFilterType },
          { label: 'Statut', options: ['tous', 'active', 'pending', 'suspended', 'banned'], val: filterStatus, set: setFilterStatus },
        ].map(f => (
          <select key={f.label} value={f.val} onChange={e => f.set(e.target.value)} style={{
            border: `1px solid ${c.border}`, borderRadius: 9, padding: '8px 14px',
            fontSize: 13, color: c.ink, background: c.white, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
          }}>
            {f.options.map(o => <option key={o} value={o}>{o === 'tous' ? 'Tous' : o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
          </select>
        ))}
        <span style={{ fontSize: 13, color: c.muted }}>{filtered.length} résultat(s)</span>
      </div>

      {/* Table */}
      <div style={{ background: c.white, border: `1px solid ${c.border}`, borderRadius: 16, overflow: 'hidden', marginBottom: 20 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: c.offwhite }}>
              {['Utilisateur', 'Type', 'Statut', 'Inscrit le', 'Activité', 'Documents', 'Actions'].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '.06em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(user => (
              <tr key={user.id} style={{ borderTop: `1px solid ${c.border}` }}
                onMouseEnter={e => e.currentTarget.style.background = c.offwhite}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '13px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 36, height: 36, background: c.greenPale, borderRadius: 9, flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 12, color: c.green,
                    }}>
                      {user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13, color: c.ink }}>{user.name}</div>
                      <div style={{ fontSize: 11, color: c.muted }}>{user.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '13px 16px' }}><TypeBadge type={user.type} /></td>
                <td style={{ padding: '13px 16px' }}><StatusBadge status={user.status} /></td>
                <td style={{ padding: '13px 16px', fontSize: 12, color: c.muted }}>{user.joined}</td>
                <td style={{ padding: '13px 16px', fontSize: 12, color: c.muted }}>
                  {user.type === 'vendeur'
                    ? <><strong style={{ color: c.ink }}>{user.panels}</strong> panneaux<br />{user.revenue.toLocaleString()} XAF</>
                    : <><strong style={{ color: c.ink }}>{user.orders}</strong> commandes<br />{user.spent.toLocaleString()} XAF</>}
                </td>
                <td style={{ padding: '13px 16px' }}>
                  {user.type === 'vendeur'
                    ? <span style={{ fontSize: 12, color: user.docs ? c.green : c.muted, fontWeight: 600 }}>
                      {user.docs ? '✓ Fournis' : '✗ Manquants'}
                    </span>
                    : <span style={{ fontSize: 11, color: c.muted }}>N/A</span>}
                </td>
                <td style={{ padding: '13px 16px' }}>
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                    <button onClick={() => setSelectedUser(user)} style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${c.border}`, background: 'transparent', fontSize: 11, color: c.muted, cursor: 'pointer' }}>
                      👁️ Voir
                    </button>
                    {user.status === 'pending' && user.type === 'vendeur' && (
                      <button onClick={() => setActionModal({ user, type: 'validate' })} style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: c.greenPale, fontSize: 11, color: c.green, fontWeight: 600, cursor: 'pointer' }}>
                        ✓ Valider
                      </button>
                    )}
                    {user.status === 'active' && (
                      <button onClick={() => setActionModal({ user, type: 'suspend' })} style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: c.orangePale, fontSize: 11, color: c.orange, fontWeight: 600, cursor: 'pointer' }}>
                        ⏸ Suspendre
                      </button>
                    )}
                    {user.status !== 'banned' && (
                      <button onClick={() => setActionModal({ user, type: 'ban' })} style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: '#FEECEC', fontSize: 11, color: '#C0392B', fontWeight: 600, cursor: 'pointer' }}>
                        🚫 Bannir
                      </button>
                    )}
                    <button onClick={() => setActionModal({ user, type: 'reset' })} style={{ padding: '4px 10px', borderRadius: 6, border: `1px solid ${c.border}`, background: 'transparent', fontSize: 11, color: c.muted, cursor: 'pointer' }}>
                      🔑 Reset MDP
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* User detail modal */}
      {selectedUser && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={e => { if (e.target === e.currentTarget) setSelectedUser(null); }}>
          <div style={{ background: c.white, borderRadius: 20, padding: 32, width: 520, maxHeight: '85vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, color: c.ink }}>Profil complet</h3>
              <button onClick={() => setSelectedUser(null)} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: c.muted }}>✕</button>
            </div>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 24, padding: 16, background: c.offwhite, borderRadius: 12 }}>
              <div style={{ width: 52, height: 52, background: c.greenPale, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 18, color: c.green }}>
                {selectedUser.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 17, fontWeight: 800, color: c.ink }}>{selectedUser.name}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                  <TypeBadge type={selectedUser.type} />
                  <StatusBadge status={selectedUser.status} />
                </div>
              </div>
            </div>
            {[
              { label: 'Email', value: selectedUser.email },
              { label: 'Téléphone', value: selectedUser.phone },
              { label: 'Date d\'inscription', value: selectedUser.joined },
              { label: 'Documents', value: selectedUser.docs ? 'Fournis ✓' : 'Non fournis' },
              selectedUser.type === 'vendeur'
                ? { label: 'Panneaux actifs', value: selectedUser.panels }
                : { label: 'Commandes', value: selectedUser.orders },
            ].map(row => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${c.border}`, fontSize: 13 }}>
                <span style={{ color: c.muted }}>{row.label}</span>
                <span style={{ fontWeight: 600, color: c.ink }}>{row.value}</span>
              </div>
            ))}
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              {selectedUser.status === 'pending' && selectedUser.type === 'vendeur' && (
                <button onClick={() => { setSelectedUser(null); setActionModal({ user: selectedUser, type: 'validate' }); }} style={{ flex: 1, background: c.green, color: '#fff', border: 'none', padding: '11px', borderRadius: 9, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                  ✓ Valider le compte
                </button>
              )}
              <button onClick={() => { setSelectedUser(null); setActionModal({ user: selectedUser, type: 'suspend' }); }} style={{ flex: 1, background: c.orangePale, color: c.orange, border: 'none', padding: '11px', borderRadius: 9, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                ⏸ Suspendre
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Action modal (suspend/ban/validate/reset) */}
      {actionModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={e => { if (e.target === e.currentTarget) setActionModal(null); }}>
          <div style={{ background: c.white, borderRadius: 20, padding: 32, width: 440 }}>
            <div style={{ fontSize: 36, textAlign: 'center', marginBottom: 16 }}>
              {actionModal.type === 'validate' ? '✅' : actionModal.type === 'ban' ? '🚫' : actionModal.type === 'reset' ? '🔑' : '⏸'}
            </div>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 800, color: c.ink, textAlign: 'center', marginBottom: 8 }}>
              {actionModal.type === 'validate' ? 'Valider le compte vendeur' :
                actionModal.type === 'ban' ? 'Bannir l\'utilisateur' :
                  actionModal.type === 'reset' ? 'Réinitialiser le mot de passe' :
                    'Suspendre l\'utilisateur'}
            </h3>
            <p style={{ fontSize: 13, color: c.muted, textAlign: 'center', marginBottom: 20 }}>
              {actionModal.type === 'validate'
                ? `Activer le compte de ${actionModal.user.name} après vérification des documents RCCM et CNI.`
                : actionModal.type === 'reset'
                  ? `Un lien de réinitialisation sera envoyé à ${actionModal.user.email}.`
                  : `Cette action affectera le compte de ${actionModal.user.name}.`}
            </p>
            {(actionModal.type === 'suspend' || actionModal.type === 'ban') && (
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: c.muted, display: 'block', marginBottom: 8 }}>
                  Motif (obligatoire)
                </label>
                <textarea
                  value={motif} onChange={e => setMotif(e.target.value)}
                  placeholder="Décrivez la raison de cette action..."
                  rows={3}
                  style={{ width: '100%', border: `1.5px solid ${c.border}`, borderRadius: 9, padding: '10px 12px', fontSize: 13, fontFamily: "'DM Sans', sans-serif", resize: 'none', outline: 'none' }}
                />
              </div>
            )}
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => { setActionModal(null); setMotif(''); }} style={{ flex: 1, background: 'transparent', color: c.muted, border: `1px solid ${c.border}`, padding: '11px', borderRadius: 9, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                Annuler
              </button>
              <button onClick={() => { setActionModal(null); setMotif(''); }} style={{
                flex: 1, border: 'none', padding: '11px', borderRadius: 9, fontWeight: 700, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                background: actionModal.type === 'validate' ? c.green : actionModal.type === 'ban' ? '#C0392B' : c.orange,
                color: '#fff',
              }}>
                {actionModal.type === 'validate' ? 'Confirmer la validation' :
                  actionModal.type === 'ban' ? 'Confirmer le bannissement' :
                    actionModal.type === 'reset' ? 'Envoyer le lien' : 'Confirmer la suspension'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
