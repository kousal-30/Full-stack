import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Minimize2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import './ChatWidget.css';

const ChatWidget = ({ companyId }) => {
  const { user } = useAuth();
  const { getCompanyChat, addChatMessage, getCompany } = useData();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  
  const company = getCompany(companyId);

  useEffect(() => {
    if (companyId) {
      const chat = getCompanyChat(companyId);
      setMessages(chat);
    }
  }, [companyId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!newMessage.trim() || !user || !companyId) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: newMessage,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    };

    addChatMessage(companyId, userMessage);
    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');

    // Simulate company response
    setIsTyping(true);
    setTimeout(() => {
      const responses = [
        "Thanks for your interest! We're reviewing your message.",
        "That's a great question. Let me check and get back to you.",
        "We have several positions that might interest you. Would you like to schedule a call?",
        "Absolutely! Feel free to submit your application through our booth.",
        "Thank you for reaching out. Our team will be in touch soon."
      ];
      
      const companyResponse = {
        id: Date.now() + 1,
        sender: 'company',
        text: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      };
      
      addChatMessage(companyId, companyResponse);
      setMessages(prev => [...prev, companyResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!companyId) return null;

  return (
    <>
      <button 
        className="chat-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <Minimize2 size={24} /> : <MessageCircle size={24} />}
      </button>

      {isOpen && (
        <div className="chat-widget">
          <div className="chat-header">
            <div className="chat-company-info">
              <img src={company?.logo} alt={company?.name} />
              <div>
                <h4>{company?.name}</h4>
                <span className="chat-status">
                  <span className="status-dot"></span>
                  Online
                </span>
              </div>
            </div>
            <button className="chat-close" onClick={() => setIsOpen(false)}>
              <X size={20} />
            </button>
          </div>

          <div className="chat-messages">
            {messages.length === 0 ? (
              <div className="chat-empty">
                <MessageCircle size={40} />
                <p>Start a conversation with {company?.name}</p>
              </div>
            ) : (
              messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`chat-message ${msg.sender === 'user' ? 'sent' : 'received'}`}
                >
                  <div className="message-bubble">
                    <p>{msg.text}</p>
                    <span className="message-time">{msg.timestamp}</span>
                  </div>
                </div>
              ))
            )}
            {isTyping && (
              <div className="chat-message received">
                <div className="message-bubble typing">
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input">
            <input
              type="text"
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button onClick={handleSend} disabled={!newMessage.trim()}>
              <Send size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
