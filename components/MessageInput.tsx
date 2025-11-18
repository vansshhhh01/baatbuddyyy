
import React, { useState } from 'react';

interface MessageInputProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSendMessage(text.trim());
      setText('');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-light-panel/80 dark:bg-dark-panel/80 backdrop-blur-lg border-t border-light-border dark:border-dark-border"
    >
      <div className="flex items-center bg-gray-100 dark:bg-gray-700/50 rounded-xl p-2">
        <button type="button" className="p-2 text-gray-500 dark:text-gray-400 hover:text-primary">
          <i className="fas fa-smile text-xl"></i>
        </button>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-transparent px-4 py-2 focus:outline-none text-light-text dark:text-dark-text"
        />
        <button type="button" className="p-2 text-gray-500 dark:text-gray-400 hover:text-primary">
          <i className="fas fa-paperclip text-xl"></i>
        </button>
        <button
          type="submit"
          disabled={isLoading || !text.trim()}
          className="ml-2 bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center transition-all duration-200 hover:bg-primary/90 disabled:bg-primary/50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <i className="fas fa-spinner fa-spin"></i>
          ) : (
            <i className="fas fa-paper-plane"></i>
          )}
        </button>
      </div>
    </form>
  );
};

export default MessageInput;
