import { create } from 'zustand';
import { mockConversations, type Conversation, type Message } from '@/lib/mockData';

interface ConversationsState {
  conversations: Conversation[];
  getOrCreateConversation: (participantName: string) => string;
  addMessage: (conversationId: string, text: string) => void;
  markAsRead: (conversationId: string) => void;
}

export const useConversationsStore = create<ConversationsState>((set, get) => ({
  conversations: mockConversations,

  getOrCreateConversation: (participantName) => {
    const existing = get().conversations.find((c) => c.participantName === participantName);
    if (existing) return existing.id;

    const newConv: Conversation = {
      id: `conv-${Date.now()}`,
      participantName,
      lastMessage: '',
      lastMessageAt: '',
      unread: 0,
      messages: [],
    };
    set((state) => ({ conversations: [newConv, ...state.conversations] }));
    return newConv.id;
  },

  addMessage: (conversationId, text) => {
    const newMsg: Message = {
      id: `m-${Date.now()}`,
      text,
      sentByMe: true,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };
    set((state) => ({
      conversations: state.conversations.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              messages: [...c.messages, newMsg],
              lastMessage: text,
              lastMessageAt: 'agora',
              unread: 0,
            }
          : c,
      ),
    }));
  },

  markAsRead: (conversationId) =>
    set((state) => ({
      conversations: state.conversations.map((c) =>
        c.id === conversationId ? { ...c, unread: 0 } : c,
      ),
    })),
}));
