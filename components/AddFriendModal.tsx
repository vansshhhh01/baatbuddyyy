import React, { useState } from 'react';

interface AddFriendModalProps {
  onClose: () => void;
  onSendRequest: (username: string) => void;
}

const AddFriendModal: React.FC<AddFriendModalProps> = ({ onClose, onSendRequest }) => {
  const [username, setUsername] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onSendRequest(username.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-light-panel dark:bg-dark-panel rounded-2xl shadow-xl w-full max-w-sm p-6 border border-light-border dark:border-dark-border">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-light-text dark:text-dark-text">Add New Friend</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Enter your friend's username to send a request.</p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="username" className="text-sm font-medium text-light-text dark:text-dark-text">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="@username"
            className="mt-1 w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700/50 border border-light-border dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <button
            type="submit"
            className="w-full mt-6 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-dark-bg"
          >
            Send Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddFriendModal;
