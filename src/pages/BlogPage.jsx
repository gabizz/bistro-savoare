import { useEffect, useState } from 'react';
import ArticleCard from '../components/ArticleCard';

// Topicuri rapide de căutare (termenii API-ului TheMealDB sunt în limba engleză)
const QUICK_TOPICS = [
  { label: 'Pui', query: 'chicken' },
  { label: 'Paste', query: 'pasta' },
  { label: 'Fructe de mare', query: 'seafood' },
  { label: 'Supe', query: 'soup' },
  { label: 'Ciocolată', query: 'chocolate' },
];

/**
 * Pagina de blog culinar ("/blog") — preia rețete în timp real dintr-un API public gratuit
 * (TheMealDB) și le afișează sub formă de articole.
 */
export default function BlogPage() {
  // "query" este termenul efectiv trimis către API
  const [query, setQuery] = useState('chicken');
  // "inputValue" urmărește ce tastează utilizatorul înainte să apese butonul "Caută"
  const [inputValue, setInputValue] = useState('');

  // Cele 3 stări clasice pentru orice cerere asincronă (fetch): date, încărcare, eroare
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect rulează la montarea componentei și ori de câte ori se schimbă "query"
  useEffect(() => {
    // AbortController permite anularea cererii HTTP dacă componenta se demontează
    // sau dacă utilizatorul pornește o altă căutare înainte ca prima să se termine.
    const controller = new AbortController();

    async function fetchArticles() {
      setLoading(true);
      setError(null);

      try {
        // encodeURIComponent protejează URL-ul dacă termenul conține spații sau caractere speciale
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );

        // fetch() nu aruncă eroare automat pentru statusuri 404/500, deci verificăm response.ok
        if (!response.ok) {
          throw new Error(`Eroare HTTP: ${response.status}`);
        }

        const data = await response.json();
        // API-ul returnează null pentru data.meals dacă nu găsește nimic; folosim ?? [] ca fallback
        setArticles(data.meals ?? []);
      } catch (err) {
        // Ignorăm eroarea de tip AbortError deoarece anularea a fost intenționată
        if (err.name !== 'AbortError') {
          setError('Nu am putut încărca articolele culinare. Verifică conexiunea la internet.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();

    // Funcția de cleanup a lui useEffect: se execută înainte de următorul efect sau la demontare
    return () => controller.abort();
  }, [query]);

  function handleSearchSubmit(event) {
    // Oprim comportamentul implicit al formularului (reîncărcarea paginii)
    event.preventDefault();
    const cleaned = inputValue.trim();
    if (cleaned) {
      setQuery(cleaned);
    }
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h1>Blog culinar</h1>
          <p className="section-subtitle">
            Articole și rețete din bucătăria internațională, preluate live prin <code>fetch</code>{' '}
            din API-ul public gratuit <strong>TheMealDB</strong>.
          </p>
        </div>

        <div className="toolbar">
          <div className="filter-pills" role="group" aria-label="Subiecte populare">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic.query}
                type="button"
                className={`pill-btn ${query === topic.query ? 'is-active' : ''}`}
                onClick={() => {
                  setInputValue(topic.query);
                  setQuery(topic.query);
                }}
              >
                {topic.label}
              </button>
            ))}
          </div>

          <search>
            <form className="search-box" onSubmit={handleSearchSubmit}>
              <label htmlFor="blog-search" style={{ position: 'absolute', left: '-9999px' }}>
                Caută rețete în engleză
              </label>
              <input
                id="blog-search"
                type="search"
                className="input"
                placeholder="Caută rețetă (ex: salmon, cake)..."
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                Caută
              </button>
            </form>
          </search>
        </div>

        {/* Afișăm starea corespunzătoare: loading -> error -> listă goală -> articole */}
        {loading && <div className="status-banner">Se încarcă articolele culinare...</div>}

        {error && <div className="status-banner is-error">{error}</div>}

        {!loading && !error && articles.length === 0 && (
          <div className="status-banner">
            Nu am găsit articole pentru termenul „{query}”. Încearcă un alt cuvânt în engleză (ex:
            beef, salad, pie).
          </div>
        )}

        {!loading && !error && articles.length > 0 && (
          <div className="cards-grid">
            {articles.map((meal) => (
              <ArticleCard key={meal.idMeal} meal={meal} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
