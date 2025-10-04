import { useState, useEffect } from 'react';

const STORAGE_KEY = 'dobby_chat_history';

export function useChatHistory() {
  const [chats, setChats] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);

  // Load chats from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setChats(parsed);
      } catch (err) {
        console.error('Failed to load chat history:', err);
      }
    }
  }, []);

  // Save chats to localStorage whenever they change
  useEffect(() => {
    if (chats.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
    }
  }, [chats]);

  // Create new chat
  const createNewChat = () => {
    const newChat = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setChats(prev => [newChat, ...prev]);
    setCurrentChatId(newChat.id);
    return newChat.id;
  };

  // Get current chat
  const getCurrentChat = () => {
    return chats.find(chat => chat.id === currentChatId);
  };

  // Update chat messages
  const updateChatMessages = (chatId, messages) => {
    setChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        // Auto-generate title from first user message
        const title = messages.find(m => m.role === 'user')?.content.slice(0, 50) || 'New Chat';
        return {
          ...chat,
          messages,
          title,
          updatedAt: new Date().toISOString(),
        };
      }
      return chat;
    }));
  };

  // Rename chat
  const renameChat = (chatId, newTitle) => {
    setChats(prev => prev.map(chat =>
      chat.id === chatId ? { ...chat, title: newTitle } : chat
    ));
  };

  // Delete chat
  const deleteChat = (chatId) => {
    setChats(prev => prev.filter(chat => chat.id !== chatId));
    if (currentChatId === chatId) {
      setCurrentChatId(null);
    }
  };

  // Switch chat
  const switchChat = (chatId) => {
    setCurrentChatId(chatId);
  };

  return {
    chats,
    currentChatId,
    currentChat: getCurrentChat(),
    createNewChat,
    updateChatMessages,
    renameChat,
    deleteChat,
    switchChat,
  };
}