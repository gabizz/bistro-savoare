import { Link } from 'react-router-dom';

/**
 * Card pentru un articol culinar generat din API-ul public TheMealDB.
 * Primește obiectul "meal" returnat de API ca prop.
 */
export default function ArticleCard({ meal }) {
  // Creăm un rezumat scurt din instrucțiunile rețetei (primele ~120 de caractere).
  // Dacă API-ul nu are instrucțiuni pentru acel preparat, afișăm un text de rezervă (fallback).
  const excerpt = meal.strInstructions
    ? `${meal.strInstructions.slice(0, 120).trim()}...`
    : 'Descoperă povestea, ingredientele și pașii de preparare pentru acest preparat.';

  return (
    <article className="card">
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="card-media"
        width="400"
        height="300"
        loading="lazy"
      />

      <div className="card-body">
        <div className="card-top">
          <h3 className="card-title">{meal.strMeal}</h3>
        </div>

        <div className="tag-list" style={{ marginBlockEnd: '0.75rem' }}>
          {/* Afișăm categoria și zona geografică doar dacă sunt prezente în răspunsul API */}
          {meal.strCategory && <span className="tag">{meal.strCategory}</span>}
          {meal.strArea && <span className="tag">{meal.strArea}</span>}
        </div>

        <p className="card-description">{excerpt}</p>

        <div className="card-meta">
          {/* Construim dinamic URL-ul către pagina de detaliu folosind idMeal (ex: /blog/52777) */}
          <Link to={`/blog/${meal.idMeal}`} className="btn btn-secondary">
            Citește articolul
          </Link>
        </div>
      </div>
    </article>
  );
}
