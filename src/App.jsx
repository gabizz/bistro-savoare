// Importăm componentele principale din react-router-dom:
// - HashRouter: activează rutarea bazată pe hash-ul din URL (ex: /#/meniu), permițând refresh și acces direct pe găzduire statică.
// - Routes: containerul care alege prima rută potrivită cu URL-ul curent.
// - Route: asociază o cale URL (path) cu o componentă React (element).
import { HashRouter, Route, Routes } from 'react-router-dom';

// Layout-ul comun (Navbar + zonă dinamică <Outlet /> + Footer)
import Layout from './components/Layout';

// Paginile aplicației
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import BlogPage from './pages/BlogPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

/**
 * Configurația centrală de rutare a aplicației.
 * Folosim „Nested Routes” (rute imbricate):
 * Ruta părinte <Route element={<Layout />}> randează scheletul comun,
 * iar rutele copil se afișează automat în interiorul lui <Outlet /> din Layout.jsx.
 */
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* "index" înseamnă ruta implicită a părintelui, adică "/" */}
          <Route index element={<HomePage />} />

          {/* Rute statice pentru paginile principale */}
          <Route path="meniu" element={<MenuPage />} />
          <Route path="blog" element={<BlogPage />} />

          {/* Rută dinamică: ":id" este un parametru variabil (ex: /blog/52777)
              pe care îl citim în ArticleDetailPage cu hook-ul useParams() */}
          <Route path="blog/:id" element={<ArticleDetailPage />} />

          <Route path="contact" element={<ContactPage />} />

          {/* Ruta wildcard "*" prinde orice URL necunoscut și afișează pagina 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
