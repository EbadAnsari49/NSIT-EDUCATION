import React, { useState, useRef, useEffect } from 'react';
import { useChat } from './useChat';
import Message from './Message';
import './ChatInterface.css';

const LoadingDots = () => (
  <div className="typing-indicator">
    <div className="dot"></div>
    <div className="dot"></div>
    <div className="dot"></div>
  </div>
);

const ChatInterface = () => {
  const { messages, sendMessage, isLoading } = useChat();
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const suggestions = [
    "Courses Offered",
    "Admissions Process",
    "Course Fees",
    "Certification",
    "Placement Support",
    "Beginner Eligibility",
    "Give me a study tip",
    "I am bored"
  ];

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      sendMessage(inputValue);
      setInputValue('');
    }
  };

  const handleSuggestionClick = (suggestion) => {
    if (!isLoading) {
      sendMessage(suggestion);
    }
  };

  return (
    <div className="chat-interface">
      <div className="messages-list">
        {messages.map((msg, index) => <Message key={index} message={msg} />)}
        {isLoading && (
          <div className="assistant-typing">
            <div className="message-container assistant">
              <div className="message-bubble typing-bubble">
                <LoadingDots />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="suggestions-container">
        {suggestions.map((s, i) => (
          <button 
            key={i} 
            className="suggestion-chip"
            onClick={() => handleSuggestionClick(s)}
            disabled={isLoading}
          >
            {s}
          </button>
        ))}
      </div>

      <form className="input-area" onSubmit={handleSubmit}>
        <input 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} 
          placeholder="Ask me something..." 
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading || !inputValue.trim()}>Send</button>
      </form>
    </div>
  );
};

export default ChatInterface;