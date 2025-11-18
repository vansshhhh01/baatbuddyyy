import React, { useState } from 'react';
import { Chat, User } from '../types';

interface ChatListItemProps {
  chat: Chat;
  isActive: boolean;
  onSelect: () => void;
}

const ChatListItem: React.FC<ChatListItemProps> = ({ chat, isActive, onSelect }) => {
  const lastMessage = chat.messages[chat.messages.length - 1];
  const lastMessageText = lastMessage ? lastMessage.text : 'No messages yet.';
  const lastMessageTime = lastMessage ? new Date(lastMessage.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
  
  return (
    <div
      onClick={onSelect}
      className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors ${
        isActive ? 'bg-primary/20' : 'hover:bg-gray-100 dark:hover:bg-gray-700/50'
      }`}
    >
      <div className="relative">
        <img src={chat.user.avatar} alt={chat.user.name} className="w-12 h-12 rounded-full object-cover" />
        {chat.user.status === 'online' && (
          <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-light-panel dark:ring-dark-panel"></span>
        )}
      </div>
      <div className="flex-1 ml-4 overflow-hidden">
        <div className="flex items-baseline justify-between">
          <h3 className="font-bold text-sm text-light-text dark:text-dark-text truncate">{chat.user.name}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">{lastMessageTime}</p>
        </div>
        <div className="flex items-center justify-between mt-1">
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{lastMessageText}</p>
          {chat.unreadCount > 0 && (
            <span className="bg-primary text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">{chat.unreadCount}</span>
          )}
        </div>
      </div>
    </div>
  );
};


interface SidebarProps {
  chats: Chat[];
  currentUser: User;
  activeChatId: string | null;
  pendingRequestCount: number;
  onSelectChat: (chatId: string) => void;
  onAddFriend: () => void;
  onShowRequests: () => void;
  onShowSettings: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ chats, currentUser, activeChatId, pendingRequestCount, onSelectChat, onAddFriend, onShowRequests, onShowSettings }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredChats = chats.filter(chat =>
    chat.user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <aside className="w-full md:w-[320px] lg:w-[380px] bg-light-panel/80 dark:bg-dark-panel/80 backdrop-blur-lg border-r border-light-border dark:border-dark-border flex flex-col h-full">
      <header className="p-4 border-b border-light-border dark:border-dark-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
             <button onClick={onShowSettings}>
                <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-full object-cover" />
             </button>
             <h1 className="text-xl font-bold ml-3 text-light-text dark:text-dark-text">Chats</h1>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={onShowRequests} className="relative p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                <i className="fas fa-bell text-xl"></i>
                {pendingRequestCount > 0 && (
                    <span className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-accent text-white text-[10px] ring-2 ring-light-panel dark:ring-dark-panel">{pendingRequestCount}</span>
                )}
            </button>
            <button onClick={onAddFriend} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                <i className="fas fa-user-plus text-xl"></i>
            </button>
          </div>
        </div>
        <div className="relative">
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input
            type="text"
            placeholder="Search chats..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700/50 border border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </header>
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {filteredChats.map(chat => (
          <ChatListItem
            key={chat.id}
            chat={chat}
            isActive={chat.id === activeChatId}
            onSelect={() => onSelectChat(chat.id)}
          />
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
