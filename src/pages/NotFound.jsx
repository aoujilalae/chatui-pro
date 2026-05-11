import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function NotFound() {
  const navigate = useNavigate();
  const darkMode = useSelector((state) => state.settings.darkMode);

  return (
    <div className={`page not-found ${darkMode ? 'dark' : 'light'}`}>
      <div className="not-found-content">
        <span className="not-found-icon">✚</span>
        <h1 className="not-found-code">404</h1>
        <p className="not-found-title">Page introuvable</p>
        <p className="not-found-sub">Cette page n'existe pas dans le système NeoCare.</p>
        <button className="action-btn primary" onClick={() => navigate('/')} aria-label="Retour au tableau de bord">
          ← Retour au Dashboard
        </button>
      </div>
    </div>
  );
}