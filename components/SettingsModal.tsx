import React from 'react';
import { User } from '../types';
import ThemeToggle from './ThemeToggle';

interface SettingsModalProps {
  currentUser: User;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  onLogout: () => void;
  onClose: () => void;
  onShowAdminPanel: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ currentUser, theme, setTheme, onLogout, onClose, onShowAdminPanel }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-light-panel dark:bg-dark-panel rounded-2xl shadow-xl w-full max-w-md p-6 border border-light-border dark:border-dark-border relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
          <i className="fas fa-times text-xl"></i>
        </button>
        <div className="flex flex-col items-center">
          <img src={currentUser.avatar} alt={currentUser.name} className="w-24 h-24 rounded-full object-cover ring-4 ring-primary/20" />
          <h2 className="text-2xl font-bold mt-4 text-light-text dark:text-dark-text">{currentUser.name}</h2>
          <p className="text-md text-gray-500 dark:text-gray-400">@{currentUser.username}</p>
        </div>

        <div className="mt-8 space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
            <div className="flex items-center">
              <i className="fas fa-palette w-5 text-center text-gray-500 dark:text-gray-400 mr-3"></i>
              <span className="font-medium text-light-text dark:text-dark-text">Theme</span>
            </div>
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>

           <button className="flex items-center w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50">
                <i className={`fas fa-user-edit w-5 text-center text-gray-500 dark:text-gray-400 mr-3`}></i>
                <span>Edit Profile</span>
            </button>
             <button className="flex items-center w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50">
                <i className={`fas fa-shield-alt w-5 text-center text-gray-500 dark:text-gray-400 mr-3`}></i>
                <span>Privacy & Safety</span>
            </button>
             {currentUser.isAdmin && (
                <button onClick={onShowAdminPanel} className="flex items-center w-full text-left p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50">
                    <i className={`fas fa-user-shield w-5 text-center text-gray-500 dark:text-gray-400 mr-3`}></i>
                    <span>Admin Panel</span>
                </button>
            )}
        </div>

        <div className="mt-8 border-t border-light-border dark:border-dark-border pt-4">
           <button onClick={onLogout} className="flex items-center w-full text-left p-3 rounded-lg text-accent hover:bg-accent/10">
                <i className={`fas fa-sign-out-alt w-5 text-center mr-3`}></i>
                <span className="font-semibold">Logout</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
