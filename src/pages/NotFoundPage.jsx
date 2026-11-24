import { Link } from 'react-router-dom';

/**
 * Pagina 404 — afișată automat de ruta wildcard ("*") din App.jsx
 * atunci când utilizatorul accesează un URL care nu există.
 */
export default function NotFoundPage() {
  return (
    <section className="section">
      <div className="container">
        <h1>Pagina nu a fost găsită (404)</h1>
        <p className="section-subtitle">
          Adresa accesată nu există în aplicație. Poți reveni la pagina principală sau poți explora
          meniul restaurantului.
        </p>
        <div className="hero-actions">
          <Link to="/" className="btn btn-primary">
            Înapoi acasă
          </Link>
          <Link to="/meniu" className="btn btn-secondary">
            Vezi meniul
          </Link>
        </div>
      </div>
    </section>
  );
}
