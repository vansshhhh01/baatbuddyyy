import React from 'react';
import { FriendRequest } from '../types';

interface FriendRequestsModalProps {
  requests: FriendRequest[];
  onAccept: (requestId: string) => void;
  onDecline: (requestId: string) => void;
  onClose: () => void;
}

const FriendRequestsModal: React.FC<FriendRequestsModalProps> = ({ requests, onAccept, onDecline, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-light-panel dark:bg-dark-panel rounded-2xl shadow-xl w-full max-w-sm p-6 border border-light-border dark:border-dark-border">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-light-text dark:text-dark-text">Friend Requests</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
          {requests.length > 0 ? (
            requests.map(req => (
              <div key={req.id} className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
                <div className="flex items-center">
                  <img src={req.fromUser.avatar} alt={req.fromUser.name} className="w-10 h-10 rounded-full object-cover" />
                  <div className="ml-3">
                    <p className="font-semibold text-sm text-light-text dark:text-dark-text">{req.fromUser.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">@{req.fromUser.username}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => onAccept(req.id)} className="w-8 h-8 rounded-full bg-primary/20 text-primary hover:bg-primary/30 transition-colors">
                    <i className="fas fa-check"></i>
                  </button>
                  <button onClick={() => onDecline(req.id)} className="w-8 h-8 rounded-full bg-accent/20 text-accent hover:bg-accent/30 transition-colors">
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8">No pending friend requests.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FriendRequestsModal;
