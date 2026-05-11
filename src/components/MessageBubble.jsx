export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';
  const time = new Date(message.timestamp).toLocaleTimeString('fr-FR', {
    hour: '2-digit', minute: '2-digit',
  });

  return (
    <div className={`message-row ${isUser ? 'user-row' : 'aria-row'}`}>

      {!isUser && (
        <div className="msg-avatar aria-avatar">
          <span>✚</span>
        </div>
      )}

      {isUser && (
        <div className="msg-avatar user-avatar-bubble">
          <span>👤</span>
        </div>
      )}

      <div className={`bubble ${isUser ? 'bubble-user' : 'bubble-aria'}`}>
        <p className="bubble-text">{message.text}</p>
        <span className="bubble-time">{time}</span>
      </div>

    </div>
  );
}