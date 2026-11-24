import { useEffect } from 'react';
// Outlet: locul unde React Router injectează pagina activă a rutei copil.
// useLocation: ne oferă informații despre URL-ul curent (ex: pathname).
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

/**
 * Componenta Layout definește scheletul comun al tuturor paginilor (App Shell).
 * Avantaj: Navbar și Footer nu se rescriu în fiecare pagină și rămân consistente.
 */
export default function Layout() {
  // Extragem calea curentă (ex: "/meniu", "/blog/52777")
  const { pathname } = useLocation();

  // Într-o aplicație SPA (Single Page Application), browserul nu reîncarcă pagina la navigare,
  // deci păstrează poziția de scroll. Acest useEffect readuce scroll-ul sus de tot
  // de fiecare dată când se schimbă pathname-ul.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        {/* <hr style={{ border: "4px solid red" }} /> */}
        {/* Aici va fi randată pagina corespunzătoare rutei active */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
