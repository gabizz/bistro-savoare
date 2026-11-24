import { Link } from 'react-router-dom';

/**
 * Subsolul (Footer) comun al aplicației.
 * Conține informații statice despre program și linkuri rapide către rutele interne.
 */
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>Bistro Savoare</h3>
          <p className="footer-muted">
            Bucătărie contemporană cu ingrediente locale de sezon și povești culinare din lumea întreagă.
          </p>
        </div>

        <div>
          <h3>Program</h3>
          <p className="footer-muted">
            Luni – Vineri: 11:00 – 23:00
            <br />
            Sâmbătă – Duminică: 10:00 – 23:30
          </p>
        </div>

        <div>
          <h3>Navigare rapidă</h3>
          <p className="footer-muted">
            {/* Folosim <Link> și în footer pentru navigare instantanee SPA */}
            <Link to="/meniu">Meniu complet</Link>
            <br />
            <Link to="/blog">Blog culinar</Link>
            <br />
            <Link to="/contact">Rezervări și contact</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
