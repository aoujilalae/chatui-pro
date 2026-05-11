import { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addMessage, clearMessages } from '../store/slices/messagesSlice';
import MessageBubble from '../components/MessageBubble';
import TypingIndicator from '../components/TypingIndicator';
import responsesData from '../data/responses.json';

function getAriaResponse(userText) {
  const text = userText
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const matched = [];

  for (const response of responsesData.responses) {
    if (response.triggers.length === 0) continue;

    for (const trigger of response.triggers) {
      const normalizedTrigger = trigger
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

      const regex = new RegExp(`\\b${normalizedTrigger}\\b`);

      if (regex.test(text)) {
        matched.push(response);
        break;
      }
    }
  }

  if (matched.length > 0) {
    matched.sort((a, b) => {
      const bestA = Math.max(...a.triggers.map((t) => t.length));
      const bestB = Math.max(...b.triggers.map((t) => t.length));
      return bestB - bestA;
    });
    return matched[0].message;
  }

  const defaults = responsesData.defaultResponses;
  return defaults[Math.floor(Math.random() * defaults.length)];
}

export default function Chat() {
  const dispatch = useDispatch();
  const messages = useSelector((state) => state.messages.messages);
  const { name } = useSelector((state) => state.user);
  const darkMode = useSelector((state) => state.settings.darkMode);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || isTyping) return;

    dispatch(addMessage({
      role: 'user',
      text: input.trim(),
      timestamp: new Date().toISOString(),
    }));
    setInput('');
    setIsTyping(true);

    const delay =
      responsesData.typingDelay.min +
      Math.random() * (responsesData.typingDelay.max - responsesData.typingDelay.min);

    setTimeout(() => {
      dispatch(addMessage({
        role: 'aria',
        text: getAriaResponse(input.trim()),
        timestamp: new Date().toISOString(),
      }));
      setIsTyping(false);
    }, delay);
  };

  return (
    <div className={`chat-page ${darkMode ? 'dark' : 'light'}`}>

      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="aria-avatar-header">✚</div>
          <div>
            <h2>ARIA</h2>
            <p className="aria-subtitle">Automated Response Intelligence Assistant</p>
          </div>
        </div>
        <button className="clear-btn" onClick={() => dispatch(clearMessages())}>
          ↺ Réinitialiser
        </button>
      </div>

      {/* Messages */}
      <div className="messages-container">
        {messages.length === 0 && (
          <div className="empty-chat">
            <span className="empty-icon">✚</span>
            <p>Démarrez la conversation avec ARIA</p>
            <p className="empty-sub">Disponible 24h/24 · NeoCare Medical Hub</p>
          </div>
        )}
        {messages.map((msg, index) => (
          <MessageBubble key={index} message={msg} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="chat-input-area">
        <div className="input-wrapper">
          <input
            className="chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={`Message ARIA, ${name}...`}
            disabled={isTyping}
          />
          <button
            className="send-btn"
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
          >
            ➤
          </button>
        </div>
        <p className="input-hint">Appuyez sur <kbd>Entrée</kbd> pour envoyer</p>
      </div>

    </div>
  );
}