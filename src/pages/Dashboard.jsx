import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { name } = useSelector((state) => state.user);
  const messages = useSelector((state) => state.messages.messages);
  const sessionStart = useSelector((state) => state.messages.sessionStart);
  const darkMode = useSelector((state) => state.settings.darkMode);
  const navigate = useNavigate();

  const userMessages = messages.filter((m) => m.role === 'user').length;
  const ariaMessages = messages.filter((m) => m.role === 'aria').length;

  const sessionTime = new Date(sessionStart).toLocaleTimeString('fr-FR', {
    hour: '2-digit', minute: '2-digit',
  });

  const sessionDate = new Date(sessionStart).toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long',
  });

  return (
    <div className={`page dashboard ${darkMode ? 'dark' : 'light'}`}>
      <div className="dashboard-header">
        <div className="welcome-block">
          
          <div>
            <h1 className="welcome-title">Bonjour, <span className="accent">{name}</span></h1>
            <p className="welcome-sub">Tableau de bord · NeoCare Medical Hub</p>
          </div>
        </div>
        <div className="aria-status">
          <span className="status-dot" />
          <span>ARIA opérationnelle</span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div><p className="stat-value">{messages.length}</p><p className="stat-label">Messages totaux</p></div>
        </div>
        <div className="stat-card">
          <div><p className="stat-value">{userMessages}</p><p className="stat-label">Envoyés</p></div>
        </div>
        <div className="stat-card">
          <div><p className="stat-value">{ariaMessages}</p><p className="stat-label">Réponses ARIA</p></div>
        </div>
        <div className="stat-card">
          <div><p className="stat-value">{sessionTime}</p><p className="stat-label">Début de session</p></div>
        </div>
      </div>

      <p className="session-date">{sessionDate}</p>

      <div className="quick-actions">
        <button className="action-btn primary" onClick={() => navigate('/chat')}>Ouvrir le chat</button>
        <button className="action-btn secondary" onClick={() => navigate('/settings')}>Paramètres</button>
      </div>

      <div className="info-banner">
        <p>ARIA v2.4.1 — Clinique NeoCare · Urgences disponibles 24h/24 · <strong>15</strong> ou <strong>112</strong></p>
      </div>
    </div>
  );
}