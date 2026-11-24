/**
 * Card reutilizabil pentru afișarea unui preparat din meniu.
 * Primește datele din componenta părinte prin "props" (destructuring: { item, currency }).
 * Parametrul currency are o valoare implicită ('RON') dacă nu este transmis.
 */
export default function MenuItemCard({ item, currency = 'RON' }) {
  return (
    <article className="card">
      {/* Specificăm width, height și loading="lazy" pentru performanță și stabilitate vizuală */}
      <img
        src={item.image}
        alt={item.name}
        className="card-media"
        width="400"
        height="300"
        loading="lazy"
      />

      <div className="card-body">
        <div className="card-top">
          <h3 className="card-title">{item.name}</h3>
          <span className="price-badge">
            {item.price} {currency}
          </span>
        </div>

        <p className="card-description">{item.description}</p>

        <div className="card-meta">
          <span>Gramaj: {item.weight}</span>

          {/* Randare condiționată: afișăm lista de etichete doar dacă există cel puțin un tag.
              Operatorul "?." (optional chaining) previne erorile dacă item.tags ar lipsi. */}
          {item.tags?.length > 0 && (
            <div className="tag-list">
              {/* La randarea unei liste cu .map(), React cere un atribut "key" unic pe fiecare element */}
              {item.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
