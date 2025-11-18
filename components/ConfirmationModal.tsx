import React from 'react';

interface ConfirmationModalProps {
  message: string;
  explanation: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ message, explanation, onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-light-panel dark:bg-dark-panel rounded-2xl shadow-xl w-full max-w-md p-6 text-center border border-light-border dark:border-dark-border">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-yellow-100 dark:bg-yellow-500/20">
          <i className="fas fa-exclamation-triangle text-2xl text-yellow-500"></i>
        </div>
        <h3 className="text-xl font-semibold mt-4 text-light-text dark:text-dark-text">Review Your Message</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{explanation}</p>
        <div className="my-4 p-3 bg-gray-100 dark:bg-gray-700/50 rounded-lg text-left">
            <p className="text-sm text-light-text dark:text-dark-text italic">"{message}"</p>
        </div>
        <p className="text-sm text-light-text dark:text-dark-text font-medium">This message may be hurtful. Would you like to send it anyway?</p>
        <div className="mt-6 flex justify-center space-x-4">
          <button
            onClick={onCancel}
            className="px-6 py-2.5 rounded-lg bg-gray-200 dark:bg-gray-600 text-light-text dark:text-dark-text font-semibold hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
          >
            Edit Message
          </button>
          <button
            onClick={onConfirm}
            className="px-6 py-2.5 rounded-lg bg-accent text-white font-semibold hover:bg-accent/90 transition-colors"
          >
            Send Anyway
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
