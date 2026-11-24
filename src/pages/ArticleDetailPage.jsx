import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

/**
 * Funcție ajutătoare (helper) care transformă structura plată din TheMealDB
 * (strIngredient1..20 și strMeasure1..20) într-o listă curată de string-uri.
 */
function extractIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i += 1) {
    const ingredient = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();
    if (ingredient) {
      list.push(measure ? `${ingredient} — ${measure}` : ingredient);
    }
  }
  return list;
}

/**
 * Pagina de detaliu a unui articol ("/blog/:id").
 * Demonstrează citirea parametrilor dinamici din URL cu useParams() și încărcarea detaliilor.
 */
export default function ArticleDetailPage() {
  // useParams() extrage valoarea lui ":id" din ruta "/blog/:id" definită în App.jsx
  const { id } = useParams();

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchArticleDetail() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(id)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Eroare HTTP: ${response.status}`);
        }

        const data = await response.json();
        const found = data.meals?.[0] ?? null;

        if (!found) {
          setError('Articolul solicitat nu a fost găsit.');
        } else {
          setMeal(found);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('A apărut o eroare la încărcarea articolului.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchArticleDetail();

    return () => controller.abort();
  }, [id]); // Re-executăm cererea dacă se schimbă id-ul din URL

  // Returnări timpurii (early returns) pentru stările de încărcare și eroare
  if (loading) {
    return (
      <section className="section">
        <div className="container article-detail">
          <div className="status-banner">Se încarcă articolul...</div>
        </div>
      </section>
    );
  }

  if (error || !meal) {
    return (
      <section className="section">
        <div className="container article-detail">
          <div className="status-banner is-error">{error ?? 'Articol indisponibil.'}</div>
          <p style={{ marginBlockStart: '1rem' }}>
            <Link to="/blog" className="btn btn-secondary">
              Înapoi la blog
            </Link>
          </p>
        </div>
      </section>
    );
  }

  const ingredients = extractIngredients(meal);

  return (
    <article className="section">
      <div className="container article-detail">
        <Link to="/blog" className="btn btn-secondary" style={{ marginBlockEnd: '1.25rem' }}>
          ← Înapoi la blog
        </Link>

        <h1>{meal.strMeal}</h1>

        <div className="tag-list">
          {meal.strCategory && <span className="tag">Categorie: {meal.strCategory}</span>}
          {meal.strArea && <span className="tag">Origine: {meal.strArea}</span>}
        </div>

        <img src={meal.strMealThumb} alt={meal.strMeal} className="article-hero-img" />

        {ingredients.length > 0 && (
          <section className="ingredients-box" aria-labelledby="ingredients-heading">
            <h2 id="ingredients-heading">Ingrediente necesare</h2>
            <ul className="ingredients-grid">
              {ingredients.map((entry, index) => (
                <li key={`${entry}-${index}`}>{entry}</li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="steps-heading">
          <h2 id="steps-heading">Mod de preparare</h2>
          <p className="instructions-text">{meal.strInstructions}</p>
        </section>
      </div>
    </article>
  );
}
