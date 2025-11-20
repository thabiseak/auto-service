import { useState, useEffect, useRef } from "react";
import { Send, X, Bot, User, Sparkles } from "lucide-react";
import axios from 'axios';
import "./ChatModal.css";

const ChatModal = ({ isOpen, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Scrolls to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      setMessages([{ text: "Hello! I'm your GearUp assistant. How can I help you today?", type: "bot" }]);
    }
  }, [isOpen]);
  
  // Function to scroll to the latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  if (!isOpen) return null;

  const handleInput = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    const newMessage = { type: 'user', text: prompt };
    setMessages((prev) => [...prev, newMessage]);
    setPrompt("");
    setIsTyping(true);

    try {
      const res = await axios.post('http://localhost:3000/api/chat', { prompt });
      setIsTyping(false);
      const botMessage = { type: 'bot', text: res.data.response };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error fetching AI response:", error);
      setIsTyping(false);
      const errorMessage = { type: 'bot', text: "Sorry, I'm having trouble connecting. Please try again." };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleInput(e);
    }
  };

  return (
    <div className="chat-modal-overlay">
      <div className="chat-modal-container">
        {/* Header */}
        <div className="chat-modal-header">
          <div className="chat-header-content">
            <div className="chat-header-icon">
              <Bot size={24} strokeWidth={2} />
            </div>
            <div className="chat-header-text">
              <h3>GearUp Assistant</h3>
              <p className="chat-status">
                <span className="status-dot"></span>
                Online
              </p>
            </div>
          </div>
          <button onClick={onClose} className="chat-close-btn">
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="chat-modal-content">
          <div className="chat-messages-container">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chat-message ${message.type === 'user' ? 'user-message' : 'bot-message'}`}
              >
                <div className="message-avatar">
                  {message.type === 'user' ? (
                    <User size={18} />
                  ) : (
                    <Bot size={18} />
                  )}
                </div>
                <div className="message-bubble">
                  {message.text}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="chat-message bot-message">
                <div className="message-avatar">
                  <Bot size={18} />
                </div>
                <div className="message-bubble typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input */}
        <div className="chat-modal-input-container">
          <div className="chat-input-wrapper">
            <input
              type="text"
              className="chat-input"
              placeholder="Type your message..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button 
              onClick={handleInput} 
              className="chat-send-btn"
              disabled={!prompt.trim()}
            >
              <Send size={18} />
            </button>
          </div>
          <div className="chat-powered-by">
            <Sparkles size={12} />
            <span>Powered by AI</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatModal;