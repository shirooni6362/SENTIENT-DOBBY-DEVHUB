import { User, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { formatTimeAgo } from '../../utils/formatters';

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex items-start space-x-4 mb-8 max-w-4xl ${isUser ? 'ml-auto' : ''}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-orange-400 to-primary">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
      )}

      <div className={`flex-1 ${isUser ? 'flex flex-col items-end' : ''}`}>
        <div className={`${isUser ? 'bg-primary/10 text-secondary-900' : ''} rounded-lg`}>
          {isUser ? (
            <p className="text-base leading-relaxed px-4 py-3 whitespace-pre-wrap break-words">
              {message.content}
            </p>
          ) : (
            <div className="prose prose-sm max-w-none 
              prose-headings:text-secondary-900 prose-headings:font-bold
              prose-p:text-secondary-800 prose-p:leading-relaxed prose-p:my-3
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-strong:text-secondary-900 prose-strong:font-bold
              prose-code:text-primary prose-code:bg-secondary-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:before:content-none prose-code:after:content-none
              prose-pre:bg-secondary-900 prose-pre:text-white prose-pre:p-4 prose-pre:rounded-lg prose-pre:overflow-x-auto
              prose-ul:my-2 prose-ul:list-disc prose-ul:pl-6
              prose-ol:my-2 prose-ol:list-decimal prose-ol:pl-6
              prose-li:my-1
              prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic
            ">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          )}
        </div>
        
        <span className="text-xs text-secondary-500 mt-1">
          {formatTimeAgo(message.timestamp)}
        </span>
      </div>

      {isUser && (
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-primary">
          <User className="w-4 h-4 text-white" />
        </div>
      )}
    </div>
  );
}