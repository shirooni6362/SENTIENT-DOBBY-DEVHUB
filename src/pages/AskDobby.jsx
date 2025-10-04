import { useState, useRef, useEffect } from 'react';
import { Send, Menu, Sparkles } from 'lucide-react';
import { useChat } from '../hooks/useChat';
import { useChatHistory } from '../hooks/useChatHistory';
import MessageBubble from '../components/chat/MessageBubble';
import TypingIndicator from '../components/chat/TypingIndicator';
import QuickQuestions from '../components/chat/QuickQuestions';
import ChatError from '../components/chat/ChatError';
import ChatHistorySidebar from '../components/chat/ChatHistorySidebar';

export default function AskDobby() {
  const [inputValue, setInputValue] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { messages, isLoading, error, sendMessage, clearMessages } = useChat();
  const {
    chats,
    currentChatId,
    currentChat,
    createNewChat,
    updateChatMessages,
    renameChat,
    deleteChat,
    switchChat,
  } = useChatHistory();
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const textareaRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Update current chat messages
  useEffect(() => {
    if (currentChatId && messages.length > 0) {
      updateChatMessages(currentChatId, messages);
    }
  }, [messages, currentChatId]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [inputValue]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      // Create new chat if none exists
      if (!currentChatId) {
        createNewChat();
      }
      sendMessage(inputValue);
      setInputValue('');
    }
  };

  const handleQuickQuestion = (question) => {
    if (!isLoading) {
      if (!currentChatId) {
        createNewChat();
      }
      sendMessage(question);
    }
  };

  const handleNewChat = () => {
    createNewChat();
    clearMessages();
    setIsSidebarOpen(false);
  };

  const handleSelectChat = (chatId) => {
    switchChat(chatId);
    setIsSidebarOpen(false);
    // TODO: Load messages from selected chat
  };

  return (
    <div className="fixed inset-0 flex bg-white">
      
      {/* Chat History Sidebar */}
      <ChatHistorySidebar
        chats={chats}
        currentChatId={currentChatId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onRenameChat={renameChat}
        onDeleteChat={deleteChat}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        
        {/* Top Bar */}
        <header className="h-16 border-b border-secondary-200 flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 hover:bg-secondary-100 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6 text-secondary-700" />
            </button>
            
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-primary rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-lg font-bold text-secondary-900">Ask Dobby</h1>
            </div>
          </div>
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-6 py-8">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center pt-20">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-primary rounded-full flex items-center justify-center mb-6">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-secondary-900 mb-3">
                  Hi! I'm Dobby
                </h2>
                <p className="text-secondary-600 mb-12 max-w-md text-lg">
                  I can help you with Sentient projects, documentation, and answer questions about building AI agents.
                </p>
                <QuickQuestions onQuestionClick={handleQuickQuestion} />
              </div>
            ) : (
              <>
                {messages.map((message) => (
                  <MessageBubble key={message.id} message={message} />
                ))}
                
                {isLoading && <TypingIndicator />}
                
                {error && <ChatError error={error} />}
                
                <div ref={messagesEndRef} />
              </>
            )}
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-secondary-200 bg-white flex-shrink-0">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <form onSubmit={handleSubmit} className="relative">
              <textarea
                ref={textareaRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit(e);
                  }
                }}
                placeholder="Ask me anything about Sentient..."
                rows={1}
                className="w-full px-4 py-3 pr-12 bg-white border border-secondary-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent max-h-40 overflow-y-auto"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="absolute right-2 bottom-2 p-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
            <p className="text-xs text-secondary-500 mt-2 text-center">
              Press Enter to send • Shift+Enter for new line
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}