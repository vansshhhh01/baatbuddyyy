import React from 'react';
import { User } from '../types';

interface RightPanelProps {
  user: User | null;
  onClose: () => void;
  safetyScore: number;
}

const InfoRow: React.FC<{ icon: string; title: string; value: string; }> = ({ icon, title, value }) => (
    <div className="flex items-center mt-4">
        <i className={`fas ${icon} w-5 text-center text-gray-400 mr-4`}></i>
        <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">{title}</p>
            <p className="text-sm text-light-text dark:text-dark-text">{value}</p>
        </div>
    </div>
);

const ActionButton: React.FC<{ icon: string; label: string; colorClass?: string; onClick: () => void }> = ({ icon, label, colorClass = "text-gray-500 dark:text-gray-400", onClick }) => (
    <button onClick={onClick} className={`flex items-center w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 ${colorClass}`}>
        <i className={`fas ${icon} w-5 text-center mr-4`}></i>
        <span>{label}</span>
    </button>
);


const RightPanel: React.FC<RightPanelProps> = ({ user, onClose, safetyScore }) => {
  if (!user) {
    return null;
  }

  const getScoreColor = () => {
      if (safetyScore > 70) return 'text-primary';
      if (safetyScore > 40) return 'text-yellow-500';
      return 'text-accent';
  }

  return (
    <aside className="w-full md:w-[320px] lg:w-[380px] bg-light-panel/80 dark:bg-dark-panel/80 backdrop-blur-lg border-l border-light-border dark:border-dark-border flex flex-col h-full absolute md:static right-0 top-0 z-10 transition-transform transform md:translate-x-0">
      <header className="flex items-center p-4 border-b border-light-border dark:border-dark-border">
        <button onClick={onClose} className="p-2 mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 md:hidden">
            <i className="fas fa-arrow-left"></i>
        </button>
        <h2 className="text-lg font-bold text-light-text dark:text-dark-text">Contact Info</h2>
      </header>
      
      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex flex-col items-center">
          <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full object-cover ring-4 ring-primary/20" />
          <h3 className="text-xl font-bold mt-4 text-light-text dark:text-dark-text">{user.name}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">@{user.name.toLowerCase().replace(' ', '')}</p>
        </div>

        <div className="mt-8">
            <h4 className="font-semibold text-light-text dark:text-dark-text mb-2">Chat Safety Score</h4>
            <div className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg text-center">
                <p className={`text-4xl font-bold ${getScoreColor()}`}>{safetyScore}<span className="text-2xl text-gray-400">/100</span></p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Reflects the conversation's safety based on AI analysis.</p>
            </div>
        </div>

        <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg">
            <h4 className="font-semibold text-light-text dark:text-dark-text">About</h4>
            <InfoRow icon="fa-info-circle" title="Status" value="Available for a chat!" />
            <InfoRow icon="fa-envelope" title="Email" value={`${user.name.toLowerCase().replace(' ', '.')}@example.com`} />
        </div>
        
        <div className="mt-8 space-y-2">
            <ActionButton icon="fa-ban" label="Block User" colorClass="text-accent" onClick={() => alert(`Blocked ${user.name}`)} />
            <ActionButton icon="fa-flag" label="Report User" colorClass="text-accent" onClick={() => alert(`Reported ${user.name}`)} />
            <ActionButton icon="fa-trash" label="Delete Chat" colorClass="text-accent" onClick={() => alert(`Chat with ${user.name} deleted`)} />
        </div>

      </div>
    </aside>
  );
};

export default RightPanel;
