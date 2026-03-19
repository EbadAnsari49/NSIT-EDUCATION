import React from 'react';
import './Message.css';

const Message = ({ message }) => {
  if (message.role === 'system') return null;

  return (
    <div className={'message-container ' + message.role}>
      <div className='message-bubble'>
        <div className='message-content'>{message.content}</div>
      </div>
    </div>
  );
};

export default Message;