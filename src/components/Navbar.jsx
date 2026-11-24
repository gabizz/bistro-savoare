// Link și NavLink sunt echivalentele din React Router pentru tag-ul HTML <a>.
// Diferența majoră: previn reîncărcarea completă a paginii și actualizează doar URL-ul + componentele.
import { Link, NavLink } from 'react-router-dom';

/**
 * Bara de navigație principală.
 * Folosim <NavLink> pentru linkurile din meniu deoarece adaugă automat clasa CSS "active"
 * atunci când URL-ul curent se potrivește cu atributul "to".
 */
export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container navbar">
        {/* Logo-ul duce mereu la pagina principală ("/") */}
        <Link to="/" className="brand">
          <span aria-hidden="true">🍽️</span>
          <span>Bistro Savoare</span>
        </Link>

        {/* Folosim <nav> și <ul>/<li> pentru HTML semantic și accesibilitate */}
        <nav aria-label="Navigație principală">
          <ul className="nav-links">
            <li>
              {/* "end" asigură că "/" este activ DOAR pe pagina principală,
                  nu și pe "/meniu" sau "/blog" (care încep tot cu "/") */}
              <NavLink to="/" end className="nav-link">
                Acasă
              </NavLink>
            </li>
            <li>
              <NavLink to="/meniu" className="nav-link">
                Meniu
              </NavLink>
            </li>
            <li>
              <NavLink to="/blog" className="nav-link">
                Blog culinar
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="nav-link">
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
