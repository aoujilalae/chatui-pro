export default function TypingIndicator() {
  return (
    <div className="message-row aria-row typing-row" role="status" aria-live="polite" aria-label="ARIA est en train d'écrire">
      <div className="message-avatar aria-avatar">
        <span>✚</span>
      </div>
      <div className="bubble bubble-aria typing-bubble">
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-label">ARIA est en train d'écrire...</span>
      </div>
    </div>
  );
}