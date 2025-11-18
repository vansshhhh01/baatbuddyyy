import React from 'react';

interface SafetyResourcesModalProps {
  onClose: () => void;
}

const SafetyResourcesModal: React.FC<SafetyResourcesModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-light-panel dark:bg-dark-panel rounded-2xl shadow-xl w-full max-w-lg p-6 border-2 border-accent">
        <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-accent"><i className="fas fa-shield-alt mr-2"></i>Safety Alert & Resources</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <i className="fas fa-times text-xl"></i>
            </button>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-3">
            A message in your conversation was flagged for a serious safety concern and has been escalated to campus safety. Your well-being is our priority. If you feel unsafe or need support, please use the resources below.
        </p>
        <div className="mt-6 space-y-4">
             <div className="p-4 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
                <h4 className="font-semibold text-light-text dark:text-dark-text">Campus Safety (24/7)</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">For immediate assistance or emergencies.</p>
                <a href="tel:123-456-7890" className="text-primary font-bold hover:underline">Call: (123) 456-7890</a>
            </div>
             <div className="p-4 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
                <h4 className="font-semibold text-light-text dark:text-dark-text">Counseling Services</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">Confidential support for students.</p>
                <a href="tel:123-456-7891" className="text-primary font-bold hover:underline">Call: (123) 456-7891</a>
            </div>
             <div className="p-4 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
                <h4 className="font-semibold text-light-text dark:text-dark-text">Student Conduct Office</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">To formally report an incident.</p>
                <a href="#" className="text-primary font-bold hover:underline">File a Report Online</a>
            </div>
        </div>
         <div className="mt-6 text-center">
            <button onClick={onClose} className="px-8 py-2.5 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-colors">
                I Understand
            </button>
        </div>
      </div>
    </div>
  );
};

export default SafetyResourcesModal;
