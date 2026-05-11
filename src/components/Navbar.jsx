import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
<NavLink to="/history" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
  Historique
</NavLink>

export default function Navbar() {
  const { name, avatar } = useSelector((state) => state.user);
  const darkMode = useSelector((state) => state.settings.darkMode);

  return (
    <nav className={`navbar ${darkMode ? 'dark' : 'light'}`} role="navigation" aria-label="Navigation principale">
      <div className="navbar-brand">
        <span className="brand-icon">✚</span>
        <span className="brand-name">NeoCare</span>
        <span className="brand-sub">Medical Hub</span>
      </div>

      <div className="navbar-links">
        <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} aria-label="Tableau de bord">
          <span className="nav-icon">⬡</span>
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/chat" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} aria-label="Salon de chat">
          <span className="nav-icon">◎</span>
          <span>Chat</span>
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} aria-label="Paramètres">
          <span className="nav-icon">◈</span>
          <span>Paramètres</span>
        </NavLink>
      </div>

      <div className="navbar-user">
       
        <span className="user-name">{name}</span>
      </div>
    </nav>
  );
}