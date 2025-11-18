// Fix: Removed self-import of `User` to resolve declaration conflict.
export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  status: 'online' | 'offline';
  dob: string; // YYYY-MM-DD
  isAdmin?: boolean;
}

export interface ModerationResult {
  label: 'clean' | 'harassment' | 'hate' | 'threat' | 'sexual' | 'bullying' | 'rude' | 'insensitive';
  score: number;
  explanation: string;
  severity: 1 | 2 | 3;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  read: boolean;
  moderation?: ModerationResult;
  quarantined?: boolean;
}

export interface Chat {
  id: string;
  user: User;
  messages: Message[];
  unreadCount: number;
}

export interface FriendRequest {
  id: string;
  fromUser: User;
  toUserId: string;
  status: 'pending';
}

export interface ForwardedMessage extends Message {
  recipient: User;
}
