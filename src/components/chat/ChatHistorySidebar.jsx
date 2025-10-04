import { useState } from 'react';
import { Plus, MessageSquare, Trash2, Edit2, Check, X } from 'lucide-react';
import { formatTimeAgo } from '../../utils/formatters';

export default function ChatHistorySidebar({ 
  chats, 
  currentChatId, 
  onNewChat, 
  onSelectChat, 
  onRenameChat, 
  onDeleteChat,
  isOpen,
  onClose
}) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  const startEditing = (chat) => {
    setEditingId(chat.id);
    setEditTitle(chat.title);
  };

  const saveEdit = (chatId) => {
    if (editTitle.trim()) {
      onRenameChat(chatId, editTitle.trim());
    }
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-screen w-80 bg-secondary-900 text-white z-50
        transition-transform duration-300 flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        
        {/* Header */}
        <div className="p-4 border-b border-secondary-700">
          <button
            onClick={onNewChat}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-primary hover:bg-primary-600 rounded-lg transition-colors font-medium"
          >
            <Plus className="w-5 h-5" />
            <span>New Chat</span>
          </button>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto p-2">
          {chats.length === 0 ? (
            <div className="text-center text-secondary-500 py-8">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No chat history yet</p>
            </div>
          ) : (
            <div className="space-y-1">
              {chats.map((chat) => (
                <div
                  key={chat.id}
                  className={`group relative rounded-lg transition-colors ${
                    currentChatId === chat.id 
                      ? 'bg-secondary-700' 
                      : 'hover:bg-secondary-800'
                  }`}
                >
                  {editingId === chat.id ? (
                    /* Edit Mode */
                    <div className="flex items-center space-x-2 p-3">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveEdit(chat.id);
                          if (e.key === 'Escape') cancelEdit();
                        }}
                        className="flex-1 bg-secondary-800 border border-secondary-600 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        autoFocus
                      />
                      <button
                        onClick={() => saveEdit(chat.id)}
                        className="p-1 hover:bg-secondary-600 rounded"
                      >
                        <Check className="w-4 h-4 text-green-400" />
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="p-1 hover:bg-secondary-600 rounded"
                      >
                        <X className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  ) : (
                    /* Normal Mode */
                    <>
                      <button
                        onClick={() => onSelectChat(chat.id)}
                        className="w-full text-left p-3 pr-20"
                      >
                        <h3 className="font-medium text-sm mb-1 line-clamp-2">
                          {chat.title}
                        </h3>
                        <p className="text-xs text-secondary-400">
                          {formatTimeAgo(chat.updatedAt)}
                        </p>
                      </button>

                      {/* Action Buttons */}
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => startEditing(chat)}
                          className="p-2 hover:bg-secondary-600 rounded"
                          title="Rename"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm('Delete this chat?')) {
                              onDeleteChat(chat.id);
                            }
                          }}
                          className="p-2 hover:bg-red-600 rounded"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </aside>
    </>
  );
}