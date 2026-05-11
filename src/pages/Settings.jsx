import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setName, setAvatar } from '../store/slices/userSlice';
import { toggleDarkMode, toggleNotifications, toggleSound } from '../store/slices/settingsSlice';

const AVATARS = ['avatar1','avatar2','avatar3','avatar4','avatar5'];

export default function Settings() {
  const dispatch = useDispatch();
  const { name, avatar } = useSelector((state) => state.user);
  const { darkMode, notifications, soundEnabled } = useSelector((state) => state.settings);

  const [nameInput, setNameInput] = useState(name);
  const [saved, setSaved] = useState(false);

  const handleSaveName = () => {
    if (nameInput.trim()) {
      dispatch(setName(nameInput.trim()));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <div className={`page settings-page ${darkMode ? 'dark' : 'light'}`}>
      <h1 className="page-title">⚙ Paramètres</h1>

      <section className="settings-section" aria-labelledby="profile-section">
        <h2 id="profile-section" className="section-title">Profil Agent</h2>

        <div className="setting-row">
          <label htmlFor="agent-name" className="setting-label">Nom d'affichage</label>
          <div className="setting-input-group">
            <input
              id="agent-name"
              type="text"
              className="setting-input"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
              placeholder="Votre nom"
              aria-label="Modifier le nom d'affichage"
            />
            <button
              className="save-btn"
              onClick={handleSaveName}
              aria-label="Sauvegarder le nom"
            >
              {saved ? '✓ Sauvegardé' : 'Sauvegarder'}
            </button>
          </div>
        </div>

      </section>

      <section className="settings-section" aria-labelledby="prefs-section">
        <h2 id="prefs-section" className="section-title">Préférences</h2>

        <div className="setting-row toggle-row">
          <div>
            <span className="setting-label">Mode sombre</span>
            <p className="setting-desc">Adapté aux environnements médicaux à faible luminosité</p>
          </div>
          <button
            className={`toggle ${darkMode ? 'on' : 'off'}`}
            onClick={() => dispatch(toggleDarkMode())}
            role="switch"
            aria-checked={darkMode}
            aria-label="Activer/désactiver le mode sombre"
          >
            <span className="toggle-thumb" />
          </button>
        </div>

        <div className="setting-row toggle-row">
          <div>
            <span className="setting-label">Notifications</span>
            <p className="setting-desc">Recevoir les alertes et rappels de NeoCare</p>
          </div>
          <button
            className={`toggle ${notifications ? 'on' : 'off'}`}
            onClick={() => dispatch(toggleNotifications())}
            role="switch"
            aria-checked={notifications}
            aria-label="Activer/désactiver les notifications"
          >
            <span className="toggle-thumb" />
          </button>
        </div>

        <div className="setting-row toggle-row">
          <div>
            <span className="setting-label">Sons</span>
            <p className="setting-desc">Sons de notification lors des messages ARIA</p>
          </div>
          <button
            className={`toggle ${soundEnabled ? 'on' : 'off'}`}
            onClick={() => dispatch(toggleSound())}
            role="switch"
            aria-checked={soundEnabled}
            aria-label="Activer/désactiver les sons"
          >
            <span className="toggle-thumb" />
          </button>
        </div>
      </section>

      <div className="settings-footer">
        <p>ChatUI-Pro · NeoCare Medical Hub · ARIA v2.4.1</p>
      </div>
    </div>
  );
}