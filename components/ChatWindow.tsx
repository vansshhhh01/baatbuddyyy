
import React, { useEffect, useRef } from 'react';
import { Chat, User } from '../types';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';

interface ChatWindowProps {
  chat: Chat;
  currentUser: User;
  onSendMessage: (text: string, chatId: string) => void;
  isLoading: boolean;
  onShowRightPanel: () => void;
}

const ChatHeader: React.FC<{ user: User; onShowRightPanel: () => void }> = ({ user, onShowRightPanel }) => (
  <header className="flex items-center justify-between p-4 border-b border-light-border dark:border-dark-border bg-light-panel/80 dark:bg-dark-panel/80 backdrop-blur-lg">
    <div className="flex items-center cursor-pointer" onClick={onShowRightPanel}>
      <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
      <div className="ml-3">
        <h2 className="text-lg font-bold text-light-text dark:text-dark-text">{user.name}</h2>
        <p className="text-xs text-green-500">{user.status}</p>
      </div>
    </div>
    <div className="flex items-center space-x-4 text-gray-500 dark:text-gray-400">
      <button className="hover:text-primary"><i className="fas fa-video text-xl"></i></button>
      <button className="hover:text-primary"><i className="fas fa-phone-alt text-xl"></i></button>
      <button className="hover:text-primary"><i className="fas fa-ellipsis-v text-xl"></i></button>
    </div>
  </header>
);

const WelcomeMessage: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 dark:text-gray-400">
    <div className="w-32 h-32 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full text-primary/30">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
        </svg>
    </div>
    <h2 className="text-2xl font-semibold">Welcome to BaatBuddy</h2>
    <p className="max-w-sm mt-2">Select a chat to start messaging. Your conversations are monitored by AI for a safer experience.</p>
  </div>
);


const ChatWindow: React.FC<ChatWindowProps> = ({ chat, currentUser, onSendMessage, isLoading, onShowRightPanel }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat?.messages]);

  if (!chat) {
    return <WelcomeMessage />;
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-light-bg/50 dark:bg-dark-bg/50">
      <ChatHeader user={chat.user} onShowRightPanel={onShowRightPanel} />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex flex-col">
          {chat.messages.map(message => (
            <MessageBubble
              key={message.id}
              message={message}
              isOwnMessage={message.senderId === currentUser.id}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <MessageInput onSendMessage={(text) => onSendMessage(text, chat.id)} isLoading={isLoading} />
    </div>
  );
};

export default ChatWindow;
