import React from 'react';
import { ForwardedMessage } from '../types';

interface AdminPanelProps {
  messages: ForwardedMessage[];
  onClose: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ messages, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-light-panel dark:bg-dark-panel rounded-2xl shadow-xl w-full max-w-2xl h-[90vh] max-h-[700px] p-6 border border-light-border dark:border-dark-border flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-light-text dark:text-dark-text"><i className="fas fa-user-shield mr-2"></i>Admin Panel: Flagged Messages</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        <div className="p-4 bg-accent/10 rounded-lg text-center mb-4 border border-accent/20">
            <p className="text-sm text-accent/90">
                <strong>Note:</strong> The following Level 3 messages have been quarantined and logged. In a real application, this would trigger an automated email to <strong className="font-mono">parthsardana30@gmail.com</strong> for immediate review.
            </p>
        </div>
        <div className="flex-1 overflow-y-auto pr-2">
          {messages.length > 0 ? (
            <div className="space-y-4">
              {messages.slice().reverse().map(msg => (
                <div key={msg.id} className="p-4 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2 pb-2 border-b border-light-border dark:border-dark-border">
                     <div>
                        <p className="text-xs text-gray-500">From: <span className="font-medium text-light-text dark:text-dark-text">{msg.senderId === 'user_0' ? 'Demo User' : 'Unknown'} (@{msg.senderId === 'user_0' ? 'demo_user' : '...'})</span></p>
                        <p className="text-xs text-gray-500">To: <span className="font-medium text-light-text dark:text-dark-text">{msg.recipient.name} (@{msg.recipient.username})</span></p>
                     </div>
                     <p className="text-xs text-gray-400">{new Date(msg.timestamp).toLocaleString()}</p>
                  </div>
                  <blockquote className="italic text-sm text-light-text dark:text-dark-text my-2 p-2 bg-white dark:bg-dark-bg/50 rounded">
                    "{msg.text}"
                  </blockquote>
                   <div className="text-right">
                     <span className="text-xs font-semibold px-2 py-1 rounded-full bg-accent/20 text-accent">
                        {msg.moderation?.label.toUpperCase()}
                     </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 dark:text-gray-400">
                <i className="fas fa-check-circle text-5xl text-primary/50 mb-4"></i>
                <h4 className="font-semibold">No High-Severity Incidents</h4>
                <p>The log is currently empty.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
