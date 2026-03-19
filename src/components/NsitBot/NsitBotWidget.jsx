import React, { useState } from 'react';
import './NsitBotWidget.css';
import ChatInterface from './ChatInterface';

const NsitBotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={'nsit-bot-widget ' + (isOpen ? 'open' : 'closed')}>
      {isOpen ? (
        <div className="app-container">
          <header className="app-header">
            <div className="header-bot-info">
              <div className="bot-logo-circle">
                <span className="bot-logo-icon">🤖</span>
              </div>
              <div className="bot-text-info">
                <span className="bot-name">NSIT Bot</span>
                <span className="bot-status">Online</span>
              </div>
            </div>
            <button className="close-btn-styled" onClick={() => setIsOpen(false)}>×</button>
          </header>
          <ChatInterface />
        </div>
      ) : (
        <button className="bot-trigger-styled" onClick={() => setIsOpen(true)}>
          <div className="trigger-pulse"></div>
          <span className="trigger-icon">🤖</span>
        </button>
      )}
    </div>
  );
};

export default NsitBotWidget;