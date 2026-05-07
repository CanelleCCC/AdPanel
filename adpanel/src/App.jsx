// AdPanel — Main App Router
// Usage: No react-router needed — uses simple state-based routing
import React, { useState } from 'react';
import './styles/global.css';

import LandingPage from './pages/LandingPage';
import ExplorePage from './pages/ExplorePage';
import PanelDetailPage from './pages/PanelDetailPage';
import ReservationPage from './pages/ReservationPage';
import DashboardClient from './pages/DashboardClient';
import DashboardVendeur from './pages/DashboardVendeur';
import AdminDashbord from './pages/admin/AdminDashboard';
import { LoginPage, RegisterPage } from './pages/AuthPages';


export default function App() {
  const [route, setRoute] = useState('/');

  // Simple router — parses base path
  const navigate = (href) => {
    setRoute(href);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const basePath = route.split('?')[0].split('/').filter(Boolean);
  const page = basePath[0] || '';

  const renderPage = () => {
    switch (page) {
      case '':
        return <LandingPage onNavigate={navigate} />;
      case 'explorer':
        return <ExplorePage onNavigate={navigate} />;
      case 'panneau':
        return <PanelDetailPage onNavigate={navigate} panelId={basePath[1]} />;
      case 'reserver':
        return <ReservationPage onNavigate={navigate} panelId={basePath[1]} />;
      case 'admin':
        return <AdminDashbord onNavigate={navigate} />;
      case 'dashboard':
        return <DashboardClient onNavigate={navigate} />;
      case 'dashboard-vendeur':
        return <DashboardVendeur onNavigate={navigate} />;
      case 'login':
        return <LoginPage onNavigate={navigate} />;
      case 'register':
        return <RegisterPage onNavigate={navigate} />;
      case 'register-vendeur':
        return <RegisterPage onNavigate={navigate} defaultType="vendeur" />;
      default:
        return (
          <div style={{
            minHeight: '100vh', display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            fontFamily: "'DM Sans', sans-serif", background: '#F7FAF8',
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 800, color: '#0F1A12', marginBottom: 8 }}>
              Page introuvable
            </h2>
            <p style={{ color: '#5A6B5E', marginBottom: 24 }}>Cette page n'existe pas ou a été déplacée.</p>
            <button
              onClick={() => navigate('/')}
              style={{
                background: '#1A6B3A', color: '#fff', border: 'none', padding: '12px 28px',
                borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Retour à l'accueil
            </button>
          </div>
        );
    }
  };

  return (
    <div>
      {renderPage()}
    </div>
  );
}
