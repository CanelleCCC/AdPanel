// AdPanel Admin — App principal (routeur)
import React, { useState } from 'react';
import './styles/global.css';

import LoginPage   from './pages/LoginPage';
import Layout      from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import UsersPage   from './pages/UsersPage';
import ContentPage from './pages/ContentPage';
import FinancePage from './pages/FinancePage';
import DisputesPage from './pages/DisputesPage';
import LogsPage    from './pages/LogsPage';

import { C } from './components/UI';

// Placeholder for sections in progress
function Placeholder({ title, desc }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 400 }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>🔧</div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 8 }}>{title}</h2>
      <p style={{ color: C.darkMuted, fontSize: 14, maxWidth: 380, textAlign: 'center', lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [section, setSection] = useState('dashboard');

  if (!loggedIn) {
    return <LoginPage onLogin={() => setLoggedIn(true)} />;
  }

  const renderSection = () => {
    switch (section) {
      case 'dashboard':  return <DashboardPage />;
      case 'analytics':  return <Placeholder title="Analytiques avancées" desc="Rapports détaillés, exports CSV/PDF, comparaisons périodiques. En cours de développement." />;
      case 'users':      return <UsersPage />;
      case 'panels':     return <ContentPage />;
      case 'reviews':    return <ContentPage />;
      case 'finance':    return <FinancePage />;
      case 'promos':     return <FinancePage />;
      case 'gateways':   return <FinancePage />;
      case 'disputes':   return <DisputesPage />;
      case 'logs':       return <LogsPage />;
      default:           return <DashboardPage />;
    }
  };

  return (
    <Layout section={section} onSection={setSection} onLogout={() => setLoggedIn(false)}>
      {renderSection()}
    </Layout>
  );
}
