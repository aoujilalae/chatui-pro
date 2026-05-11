import { useSelector, useDispatch } from 'react-redux';
import { clearHistory } from '../store/slices/historySlice';

export default function History() {
  const sessions = useSelector((s) => s.history.sessions);
  const darkMode = useSelector((s) => s.settings.darkMode);
  const dispatch = useDispatch();

  return (
    <div className={`page ${darkMode ? 'dark' : 'light'}`}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem'}}>
        <h1 className="page-title">Historique</h1>
        {sessions.length > 0 && (
          <button className="clear-btn" onClick={() => dispatch(clearHistory())}>🗑 Tout effacer</button>
        )}
      </div>
      {sessions.length === 0 ? (
        <p style={{color:'var(--text-muted)'}}>Aucune conversation sauvegardée.</p>
      ) : (
        sessions.map((s) => (
          <div key={s.id} className="settings-section" style={{marginBottom:'1rem'}}>
            <p style={{color:'var(--accent)',fontWeight:700}}>{s.date} à {s.time}</p>
            <p style={{color:'var(--text-secondary)',fontSize:'0.8rem',marginBottom:'0.75rem'}}>{s.messages.length} messages</p>
            {s.messages.map((m) => (
              <div key={m.id} style={{padding:'0.4rem 0',borderBottom:'1px solid var(--border-light)',fontSize:'0.85rem'}}>
                <span style={{color: m.role==='user' ? 'var(--accent)' : 'var(--green)',fontWeight:600}}>
                  {m.role === 'user' ? 'Vous' : 'ARIA'} :
                </span>{' '}
                <span style={{color:'var(--text-primary)'}}>{m.text}</span>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}