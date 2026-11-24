import { useState } from 'react';

// Obiect inițial folosit atât la pornire, cât și la resetarea formularului după trimitere
const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  guests: '2',
  date: '',
  notes: '',
};

/**
 * Pagina de contact și rezervări ("/contact").
 * Demonstrează lucrul cu formulare controlate (controlled components) folosind un singur obiect de stare.
 */
export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submittedData, setSubmittedData] = useState(null);

  // Un singur handler generic pentru toate câmpurile:
  // folosim atributul "name" al inputului pentru a actualiza cheia corespunzătoare din formData.
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    // Prevenim reîncărcarea paginii la trimiterea formularului
    event.preventDefault();
    // Salvăm o copie a datelor trimise pentru a afișa mesajul de confirmare
    setSubmittedData(formData);
    // Resetăm câmpurile formularului
    setFormData(INITIAL_FORM);
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h1>Contact și rezervări</h1>
          <p className="section-subtitle">
            Rezervă o masă sau trimite-ne un mesaj. Formularul de mai jos demonstrează gestionarea
            câmpurilor controlate (<em>controlled inputs</em>) în React.
          </p>
        </div>

        <div className="contact-grid">
          <div className="panel">
            <h2>Informații restaurant</h2>
            <p>
              <strong>Adresă:</strong> Strada Mirodeniilor nr. 14, București
            </p>
            <p>
              <strong>Telefon:</strong> 021 555 0142
            </p>
            <p>
              <strong>Email:</strong> rezervari@bistrosavoare.ro
            </p>
            <p>
              <strong>Program bucătărie:</strong> Zilnic, 11:00 – 22:30
            </p>
          </div>

          <div className="panel">
            <h2>Rezervă o masă</h2>

            {/* Afișăm bannerul de confirmare doar după ce formularul a fost trimis */}
            {submittedData && (
              <div className="status-banner is-success" style={{ marginBlockEnd: '1rem' }}>
                Mulțumim, <strong>{submittedData.name}</strong>! Cererea de rezervare pentru{' '}
                {submittedData.guests} persoane ({submittedData.date}) a fost înregistrată.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="res-name">Nume complet</label>
                <input
                  id="res-name"
                  name="name"
                  type="text"
                  className="input"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="res-email">Adresă de email</label>
                <input
                  id="res-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  className="input"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="res-phone">Telefon</label>
                <input
                  id="res-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  className="input"
                  autoComplete="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="res-guests">Număr persoane</label>
                <select
                  id="res-guests"
                  name="guests"
                  className="input"
                  value={formData.guests}
                  onChange={handleChange}
                >
                  <option value="2">2 persoane</option>
                  <option value="4">4 persoane</option>
                  <option value="6">6 persoane</option>
                  <option value="8">8 persoane</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="res-date">Data dorită</label>
                <input
                  id="res-date"
                  name="date"
                  type="date"
                  className="input"
                  required
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="res-notes">Mențiuni speciale (opțional)</label>
                <textarea
                  id="res-notes"
                  name="notes"
                  rows="3"
                  className="input"
                  value={formData.notes}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Trimite rezervarea
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
