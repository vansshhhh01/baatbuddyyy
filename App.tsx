import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import RightPanel from './components/RightPanel';
import LoginPage from './components/LoginPage';
import SignUpPage from './components/SignUpPage';
import ConfirmationModal from './components/ConfirmationModal';
import SafetyResourcesModal from './components/SafetyResourcesModal';
import AddFriendModal from './components/AddFriendModal';
import SettingsModal from './components/SettingsModal';
import FriendRequestsModal from './components/FriendRequestsModal';
import AdminPanel from './components/AdminPanel';
import { User, Chat, Message, ModerationResult, FriendRequest, ForwardedMessage } from './types';
import { moderateMessage } from './services/geminiService';

// Mock Data
const ALL_USERS: User[] = [
    { id: 'user_0', name: 'Demo User', username: 'demo_user', avatar: `https://i.pravatar.cc/150?u=user_0`, status: 'online', dob: '1995-01-01', isAdmin: true },
    { id: 'user_1', name: 'Alex Starr', username: 'alexstarr', avatar: 'https://i.pravatar.cc/150?u=user_1', status: 'online', dob: '1998-05-20' },
    { id: 'user_2', name: 'Jordan Lee', username: 'jordanlee', avatar: 'https://i.pravatar.cc/150?u=user_2', status: 'offline', dob: '1999-02-15' },
    { id: 'user_3', name: 'Casey Quinn', username: 'caseyquinn', avatar: 'https://i.pravatar.cc/150?u=user_3', status: 'online', dob: '1997-11-30' },
    { id: 'user_4', name: 'Riley Stone', username: 'rileystone', avatar: 'https://i.pravatar.cc/150?u=user_4', status: 'online', dob: '2000-08-10' },
];

const MOCK_CURRENT_USER: User = ALL_USERS[0];

const MOCK_CHATS: Chat[] = [
  {
    id: 'chat_1',
    user: ALL_USERS[1],
    unreadCount: 1,
    messages: [
      { id: 'msg_1', senderId: 'user_1', text: "Hey, did you see the project update?", timestamp: Date.now() - 100000, read: true },
      { id: 'msg_2', senderId: 'user_0', text: "Not yet, I'll check it out now. Is it good news?", timestamp: Date.now() - 90000, read: true },
      { id: 'msg_3', senderId: 'user_1', text: "Yeah, we got approved for the next phase!", timestamp: Date.now() - 80000, read: false },
    ],
  },
  {
    id: 'chat_2',
    user: ALL_USERS[2],
    unreadCount: 0,
    messages: [
       { id: 'msg_4', senderId: 'user_2', text: "Weekend plans?", timestamp: Date.now() - 500000, read: true },
       { id: 'msg_5', senderId: 'user_0', text: "Thinking of going for a hike. You?", timestamp: Date.now() - 450000, read: true },
    ],
  },
];

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authPage, setAuthPage] = useState<'login' | 'signup'>('login');
  
  const [currentUser] = useState<User>(MOCK_CURRENT_USER);
  const [chats, setChats] = useState<Chat[]>(MOCK_CHATS);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [showRightPanel, setShowRightPanel] = useState(window.innerWidth > 768);

  // Modal States
  const [pendingMessage, setPendingMessage] = useState<{ text: string; chatId: string; moderationResult: ModerationResult } | null>(null);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [showSafetyModal, setShowSafetyModal] = useState(false);
  const [showAddFriendModal, setShowAddFriendModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showFriendRequestsModal, setShowFriendRequestsModal] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  // Admin and Friend Request State
  const [forwardedToAdminMessages, setForwardedToAdminMessages] = useState<ForwardedMessage[]>([]);
  const [friendRequests, setFriendRequests] = useState<FriendRequest[]>([
      { id: 'req_1', fromUser: ALL_USERS[3], toUserId: currentUser.id, status: 'pending' },
  ]);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (storedTheme) {
      setTheme(storedTheme);
      if (storedTheme === 'dark') document.documentElement.classList.add('dark');
    }
     const handleResize = () => {
      setShowRightPanel(window.innerWidth > 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSetTheme = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const activeChat = chats.find(c => c.id === activeChatId) || null;

  const calculateSafetyScore = (chat: Chat | null): number => {
    if (!chat || chat.messages.length === 0) return 100;
    let score = 100;
    chat.messages.forEach(msg => {
      if (msg.moderation && msg.moderation.label !== 'clean') {
        score -= msg.moderation.severity * 15;
      }
    });
    return Math.max(0, score);
  };

  const safetyScore = calculateSafetyScore(activeChat);
  
  const proceedSendingMessage = (text: string, chatId: string, finalModeration?: ModerationResult) => {
    const isQuarantined = finalModeration?.severity === 3;
    const newMessage: Message = { id: `msg_${Date.now()}`, senderId: currentUser.id, text, timestamp: Date.now(), read: false, moderation: finalModeration, quarantined: isQuarantined };
    
    setChats(prev => prev.map(c => c.id === chatId ? { ...c, messages: [...c.messages, newMessage] } : c));

    if (isQuarantined) {
        setShowSafetyModal(true);
        // Forward to admin
        const recipient = chats.find(c => c.id === chatId)?.user;
        if (recipient) {
            const forwardedMessage: ForwardedMessage = { ...newMessage, recipient };
            setForwardedToAdminMessages(prev => [...prev, forwardedMessage]);
        }
        return;
    }
    
    setTimeout(() => {
        const recipient = chats.find(c => c.id === chatId)?.user;
        if (recipient) {
            const reply: Message = { id: `msg_${Date.now() + 1}`, senderId: recipient.id, text: "Got it.", timestamp: Date.now() + 1000, read: false };
            setChats(prev => prev.map(c => c.id === chatId ? { ...c, messages: [...c.messages, reply], unreadCount: c.id === activeChatId ? 0 : c.unreadCount + 1 } : c));
        }
    }, 1500);
  };

  const handleSendMessage = async (text: string, chatId: string) => {
    setIsLoading(true);
    try {
      const moderationResult = await moderateMessage(text);
      if (moderationResult.severity === 1) {
          setPendingMessage({ text, chatId, moderationResult });
          setShowConfirmationModal(true);
      } else {
        proceedSendingMessage(text, chatId, moderationResult.label !== 'clean' ? moderationResult : undefined);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const confirmAndSendMessage = () => {
    if (pendingMessage) {
        proceedSendingMessage(pendingMessage.text, pendingMessage.chatId, pendingMessage.moderationResult);
    }
    setShowConfirmationModal(false);
    setPendingMessage(null);
  };

  const handleSendFriendRequest = (username: string) => {
      const targetUser = ALL_USERS.find(u => u.username.toLowerCase() === username.toLowerCase());
      if (!targetUser) return alert('User not found.');
      if (targetUser.id === currentUser.id) return alert("You can't add yourself!");
      if (chats.some(c => c.user.id === targetUser.id)) return alert('You are already friends.');
      if (friendRequests.some(r => r.fromUser.id === currentUser.id && r.toUserId === targetUser.id)) return alert('Request already sent.');

      const newRequest: FriendRequest = {
          id: `req_${Date.now()}`,
          fromUser: currentUser,
          toUserId: targetUser.id,
          status: 'pending'
      };
      console.log("Friend request sent:", newRequest);
      alert(`Friend request sent to ${username}!`);
      setShowAddFriendModal(false);
  };

  const handleAcceptFriendRequest = (requestId: string) => {
      const request = friendRequests.find(r => r.id === requestId);
      if (!request) return;

      const newChat: Chat = {
          id: `chat_${Date.now()}`,
          user: request.fromUser,
          messages: [],
          unreadCount: 0,
      };
      setChats(prev => [newChat, ...prev]);
      setFriendRequests(prev => prev.filter(r => r.id !== requestId));
      setActiveChatId(newChat.id);
      setShowFriendRequestsModal(false);
  };

  const handleDeclineFriendRequest = (requestId: string) => {
      setFriendRequests(prev => prev.filter(r => r.id !== requestId));
  };
  
  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveChatId(null);
  };
  const handleSignUp = () => { setIsAuthenticated(true); return { success: true } };

  if (!isAuthenticated) {
    return authPage === 'login' 
        ? <LoginPage onLogin={handleLogin} onSwitchToSignUp={() => setAuthPage('signup')} />
        : <SignUpPage onSignUp={handleSignUp} onSwitchToLogin={() => setAuthPage('login')} />;
  }

  const pendingRequests = friendRequests.filter(r => r.toUserId === currentUser.id);

  return (
    <div className="flex h-screen font-sans bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text overflow-hidden">
        <Sidebar
            chats={chats}
            currentUser={currentUser}
            activeChatId={activeChatId}
            pendingRequestCount={pendingRequests.length}
            onSelectChat={(id) => {
                setActiveChatId(id);
                if (window.innerWidth < 768) setShowRightPanel(false);
                setChats(prev => prev.map(c => c.id === id ? {...c, unreadCount: 0} : c));
            }}
            onAddFriend={() => setShowAddFriendModal(true)}
            onShowRequests={() => setShowFriendRequestsModal(true)}
            onShowSettings={() => setShowSettingsModal(true)}
        />
        <main className="flex-1 flex relative">
            <ChatWindow key={activeChatId} chat={activeChat} currentUser={currentUser} onSendMessage={handleSendMessage} isLoading={isLoading} onShowRightPanel={() => setShowRightPanel(true)} />
            {showRightPanel && activeChat && <RightPanel user={activeChat.user} onClose={() => setShowRightPanel(false)} safetyScore={safetyScore} />}
        </main>
        {showConfirmationModal && pendingMessage && <ConfirmationModal message={pendingMessage.text} explanation={pendingMessage.moderationResult.explanation} onConfirm={confirmAndSendMessage} onCancel={() => { setShowConfirmationModal(false); setPendingMessage(null); }} />}
        {showSafetyModal && <SafetyResourcesModal onClose={() => setShowSafetyModal(false)} />}
        {showAddFriendModal && <AddFriendModal onClose={() => setShowAddFriendModal(false)} onSendRequest={handleSendFriendRequest} />}
        {showSettingsModal && <SettingsModal currentUser={currentUser} theme={theme} setTheme={handleSetTheme} onLogout={handleLogout} onClose={() => setShowSettingsModal(false)} onShowAdminPanel={() => setShowAdminPanel(true)} />}
        {showFriendRequestsModal && <FriendRequestsModal requests={pendingRequests} onAccept={handleAcceptFriendRequest} onDecline={handleDeclineFriendRequest} onClose={() => setShowFriendRequestsModal(false)} />}
        {showAdminPanel && <AdminPanel messages={forwardedToAdminMessages} onClose={() => setShowAdminPanel(false)} />}
    </div>
  );
};

export default App;
