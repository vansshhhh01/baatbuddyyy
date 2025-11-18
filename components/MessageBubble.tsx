import React, { useState } from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  isOwnMessage: boolean;
}

const FlaggedMessageContent: React.FC<{ message: Message }> = ({ message }) => {
  const [isRevealed, setIsRevealed] = useState(false);

  if (!message.moderation) return null;

  return (
    <div>
      {!isRevealed ? (
        <div className="text-center p-4 bg-accent/10 rounded-lg">
          <p className="text-sm font-semibold text-accent">Potentially Harmful Message</p>
          <p className="text-xs text-gray-600 dark:text-gray-300 mb-2">{message.moderation.explanation}</p>
          <button onClick={() => setIsRevealed(true)} className="text-xs bg-primary/80 text-white px-3 py-1 rounded-md hover:bg-primary">
            Click to View
          </button>
        </div>
      ) : (
        <p>{message.text}</p>
      )}
    </div>
  );
};

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwnMessage }) => {
  if (message.quarantined) {
    return (
      <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} mb-4 animate-fade-in`}>
        <div className="max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-lg bg-red-100 dark:bg-red-900/50 border border-accent/50 text-center">
          <p className="text-sm text-accent font-medium">
            <i className="fas fa-shield-alt mr-2"></i>This message has been quarantined by our safety system and is under review.
          </p>
        </div>
      </div>
    );
  }

  const isFlagged = message.moderation && message.moderation.label !== 'clean';

  const bubbleClasses = isOwnMessage
    ? 'bg-primary text-white self-end rounded-l-xl rounded-br-xl'
    : 'bg-light-panel dark:bg-dark-panel text-light-text dark:text-dark-text self-start rounded-r-xl rounded-bl-xl';

  const containerClasses = isOwnMessage ? 'justify-end' : 'justify-start';
  
  return (
    <div className={`flex ${containerClasses} mb-4 animate-fade-in`}>
      <div
        className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-lg shadow-md ${bubbleClasses}`}
      >
        {isFlagged && !isOwnMessage && message.moderation?.severity === 2 ? (
            <FlaggedMessageContent message={message} />
        ) : (
            <p className="text-sm">{message.text}</p>
        )}
        
        <div className="flex items-center justify-end mt-2 text-xs opacity-70">
          {isFlagged && isOwnMessage && (
            <div className="group relative mr-2">
              <i className={`fas fa-exclamation-triangle ${message.moderation?.severity === 1 ? 'text-yellow-300' : 'text-accent'}`}></i>
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-48 bg-gray-800 text-white text-xs rounded py-1 px-2 text-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {message.moderation?.explanation}
                <svg className="absolute text-gray-800 h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
              </div>
            </div>
          )}
          <span>{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          {isOwnMessage && (
            <i className={`fas fa-check-double ml-2 ${message.read ? 'text-blue-400' : ''}`}></i>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
