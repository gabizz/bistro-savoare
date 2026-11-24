# Bistro Savoare — Aplicație de referință React + Vite + React Router

Acest proiect este un model didactic (**hard-reference**) pentru construirea unei aplicații web moderne cu **React**, **Vite** și **React Router**.

## Cum pornești proiectul local

1. Instalează dependințele (dacă ai primit proiectul ca arhivă fără `node_modules`):
   ```bash
   npm install
   ```
2. Pornește serverul de dezvoltare Vite:
   ```bash
   npm run dev
   ```
3. Deschide în browser adresa afișată în terminal (de obicei `http://localhost:5173`).

## Structura proiectului

- `src/data/menu.json` — catalogul restaurantului grupat pe categorii (`aperitive`, `fel-principal`, `deserturi`, `bauturi`).
- `src/components/` — componente reutilizabile:
  - `Layout.jsx` — scheletul comun (`Navbar`, `<Outlet />`, `Footer`).
  - `Navbar.jsx` — navigare SPA cu `<NavLink>` și stare activă automată.
  - `MenuItemCard.jsx` — card pentru preparatele din meniu.
  - `ArticleCard.jsx` — card pentru articolele culinare din API.
- `src/pages/` — paginile mapate în router:
  - `HomePage.jsx` (`/`) — pagina de prezentare + preparate recomandate.
  - `MenuPage.jsx` (`/meniu`) — meniu complet cu filtrare pe categorii și căutare.
  - `BlogPage.jsx` (`/blog`) — articole culinare preluate live din API-ul public gratuit **TheMealDB** (`fetch` + `useEffect` + `AbortController`).
  - `ArticleDetailPage.jsx` (`/blog/:id`) — rută dinamică (`useParams`) cu ingrediente și pași de preparare.
  - `ContactPage.jsx` (`/contact`) — formular controlat pentru rezervări.
  - `NotFoundPage.jsx` (`*`) — pagină 404.
