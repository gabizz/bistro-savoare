import { Link } from 'react-router-dom';
// Vite permite importul direct al fișierelor .json ca obiecte JavaScript standard
import menuData from '../data/menu.json';
import MenuItemCard from '../components/MenuItemCard';

/**
 * Pagina principală ("/") — prezintă restaurantul și afișează preparatele recomandate.
 */
export default function HomePage() {
  // flatMap parcurge toate categoriile din menu.json și aplatizează rezultatul într-un singur array
  // cu toate preparatele care au proprietatea featured: true.
  const featuredItems = menuData.categories.flatMap((category) =>
    category.items.filter((item) => item.featured)
  );

  return (
    // Fragment React (<>...</>) — grupează mai multe secțiuni fără a adăuga un <div> inutil în DOM
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-eyebrow">Bucătărie de sezon • București</span>
            <h1>Gusturi autentice, gătite cu răbdare și pasiune</h1>
            <p className="section-subtitle">
              La Bistro Savoare combinăm ingredientele locale proaspete cu tehnici culinare moderne.
              Descoperă meniul nostru de sezon sau citește poveștile din jurnalul bucătarului.
            </p>
            <div className="hero-actions">
              <Link to="/meniu" className="btn btn-primary">
                Vezi meniul
              </Link>
              <Link to="/blog" className="btn btn-secondary">
                Citește blogul culinar
              </Link>
            </div>
          </div>

          <div className="hero-media">
            {/* Imaginea principală (LCP): NU punem loading="lazy" și folosim fetchPriority="high"
                ca browserul să o descarce imediat cu prioritate maximă */}
            <img
              src="https://www.themealdb.com/images/media/meals/8rfd4q1764112993.jpg"
              alt="Preparat cald servit la Bistro Savoare"
              width="600"
              height="450"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Recomandările bucătarului</h2>
            <p className="section-subtitle">
              Selecția noastră preferată din meniul curent, pregătită zilnic în bucătăria bistroului.
            </p>
          </div>

          <div className="cards-grid">
            {/* Randăm câte o componentă MenuItemCard pentru fiecare preparat recomandat */}
            {featuredItems.map((item) => (
              <MenuItemCard key={item.id} item={item} currency={menuData.currency} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
