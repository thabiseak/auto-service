import { MessageCircle } from "lucide-react";
import "./ChatButton.css";

const ChatButton = ({ onClick }) => {
  return (
    <button 
      onClick={onClick} 
      className="chat-button-modern"
    >
      <div className="chat-button-icon">
        <MessageCircle size={26} strokeWidth={2} />
      </div>
      <div className="chat-button-pulse"></div>
    </button>
  );
};

export default ChatButton;