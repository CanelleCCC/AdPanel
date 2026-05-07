# AdPanel 🇨🇲
**Marketplace de l'affichage publicitaire au Cameroun**

## Structure du projet

```
src/
├── App.jsx                     ← Routeur principal (state-based, sans react-router)
├── styles/
│   ├── global.css              ← Styles globaux + Google Fonts
│   └── theme.js                ← Tokens de design (couleurs, fonts)
├── components/
│   ├── UI.jsx                  ← Composants réutilisables (Button, Tag, Stars, Card...)
│   ├── Navbar.jsx              ← Barre de navigation sticky
│   └── Footer.jsx              ← Pied de page complet
└── pages/
    ├── LandingPage.jsx         ← Page d'accueil (homepage)
    ├── ExplorePage.jsx         ← Listing + filtres + recherche
    ├── PanelDetailPage.jsx     ← Fiche détaillée d'un panneau
    ├── ReservationPage.jsx     ← Tunnel de réservation (4 étapes)
    ├── DashboardClient.jsx     ← Espace annonceur
    ├── DashboardVendeur.jsx    ← Espace régie/vendeur
    └── AuthPages.jsx           ← Connexion + Inscription
```

## Routes disponibles

| Route                  | Page                          |
|------------------------|-------------------------------|
| `/`                    | Landing page                  |
| `/explorer`            | Listing des panneaux          |
| `/panneau/:id`         | Fiche détaillée               |
| `/reserver/:id`        | Tunnel de réservation         |
| `/dashboard`           | Dashboard client              |
| `/dashboard-vendeur`   | Dashboard vendeur             |
| `/login`               | Connexion                     |
| `/register`            | Inscription                   |
| `/register-vendeur`    | Inscription vendeur           |

## Installation et démarrage

```bash
npm install
npm run dev
```

## Stack technique
- **React 18** (hooks uniquement)
- **Vite** (bundler)
- **CSS-in-JS** (inline styles + CSS variables)
- **Google Fonts** : Syne (display) + DM Sans (body)
- Aucune dépendance externe UI (tout est custom)

## Palette de couleurs

| Variable       | Valeur    | Usage                    |
|----------------|-----------|--------------------------|
| Vert principal | `#1A6B3A` | CTA primaire, liens      |
| Orange         | `#E8630A` | Accent, boutons solidés  |
| Or             | `#C49A00` | Étoiles, panneaux bâche  |
| Encre          | `#0F1A12` | Textes, titres           |
| Gris chaud     | `#5A6B5E` | Textes secondaires       |

## Prochaines étapes (recommandées)
1. Connecter un backend (Node.js / Supabase) pour les données réelles
2. Intégrer une vraie carte (Leaflet + OpenStreetMap)
3. Brancher les passerelles de paiement (MTN Momo API, Orange Money API)
4. Ajouter react-router-dom pour la navigation URL réelle
5. Déployer sur Vercel ou Netlify
