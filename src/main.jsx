// StrictMode este un instrument de dezvoltare din React care verifică potențiale probleme
// (de ex. efecte fără curățare în useEffect) rulând anumite funcții de două ori în modul dev.
import { StrictMode } from 'react';

// createRoot este API-ul modern (React 18+) pentru montarea aplicației în DOM.
import { createRoot } from 'react-dom/client';

// Importăm fișierul CSS global o singură dată la rădăcina aplicației.
// Vite se ocupă automat de procesarea și includerea lui în pagină.
import './styles/index.css';

// Importăm componenta principală a aplicației (care conține routerul).
import App from './App';

// Căutăm elementul <div id="root"></div> din index.html și randăm aplicația React în el.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
