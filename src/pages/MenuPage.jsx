import { useState } from 'react';
import menuData from '../data/menu.json';
import MenuItemCard from '../components/MenuItemCard';

/**
 * Pagina de meniu ("/meniu") — încarcă produsele din menu.json și permite
 * filtrarea interactivă după categorie și căutare după text.
 */
export default function MenuPage() {
  // Stare pentru categoria selectată ('toate' afișează toate secțiunile)
  const [selectedCategory, setSelectedCategory] = useState('toate');
  // Stare pentru textul introdus în câmpul de căutare
  const [searchTerm, setSearchTerm] = useState('');

  // Normalizăm termenul de căutare o singură dată (fără spații la capete, litere mici)
  const normalizedQuery = searchTerm.trim().toLowerCase();

  // Calculăm categoriile și preparatele vizibile la fiecare randare (derived state):
  // Nu avem nevoie de un al doilea useState pentru lista filtrată!
  const visibleCategories = menuData.categories
    // 1. Păstrăm doar categoria selectată (sau toate, dacă e ales 'toate')
    .filter((category) => selectedCategory === 'toate' || category.id === selectedCategory)
    // 2. În fiecare categorie rămasă, filtrăm preparatele după textul căutat
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => {
        if (!normalizedQuery) return true;
        return (
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.description.toLowerCase().includes(normalizedQuery)
        );
      }),
    }))
    // 3. Eliminăm categoriile care au rămas fără niciun preparat după căutare
    .filter((category) => category.items.length > 0);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h1>Meniul restaurantului</h1>
          <p className="section-subtitle">
            Catalogul complet este încărcat dinamic din fișierul local <code>menu.json</code> și
            grupat pe categorii culinare.
          </p>
        </div>

        {/* Bara de filtre și căutare */}
        <div className="toolbar">
          <div className="filter-pills" role="group" aria-label="Filtrare după categorie">
            <button
              type="button"
              className={`pill-btn ${selectedCategory === 'toate' ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory('toate')}
            >
              Toate categoriile
            </button>

            {/* Generăm dinamic câte un buton pentru fiecare categorie din JSON */}
            {menuData.categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`pill-btn ${selectedCategory === category.id ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Elementul HTML semantic <search> marchează zona de căutare */}
          <search className="search-box">
            <label htmlFor="menu-search" style={{ position: 'absolute', left: '-9999px' }}>
              Caută în meniu
            </label>
            {/* Input controlat: valoarea lui este legată de starea searchTerm */}
            <input
              id="menu-search"
              type="search"
              className="input"
              placeholder="Caută preparat..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </search>
        </div>

        {/* Randare condiționată: mesaj dacă nu există rezultate sau lista de categorii */}
        {visibleCategories.length === 0 ? (
          <div className="status-banner">
            Nu am găsit niciun preparat care să corespundă căutării „{searchTerm}”.
          </div>
        ) : (
          visibleCategories.map((category) => (
            <section key={category.id} className="menu-category-section">
              <div className="menu-category-header">
                <div>
                  <h2>{category.name}</h2>
                  <p className="section-subtitle" style={{ marginBlockEnd: 0 }}>
                    {category.description}
                  </p>
                </div>
                <span className="footer-muted">{category.items.length} preparate</span>
              </div>

              <div className="cards-grid">
                {category.items.map((item) => (
                  <MenuItemCard key={item.id} item={item} currency={menuData.currency} />
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </section>
  );
}
