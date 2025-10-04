import { ExternalLink, Eye, Clock, Sparkles } from 'lucide-react';
import { formatCompactNumber, getDifficultyColor } from '../../utils/formatters';

export default function ResourceCard({ resource, onClick }) {
  const getTypeIcon = (type) => {
    const icons = {
      documentation: '📚',
      tutorial: '🎯',
      framework: '⚙️',
      program: '💰',
      community: '👥',
    };
    return icons[type] || '📄';
  };

  const getTypeColor = (type) => {
    const colors = {
      documentation: 'bg-blue-50 text-blue-700',
      tutorial: 'bg-green-50 text-green-700',
      framework: 'bg-purple-50 text-purple-700',
      program: 'bg-orange-50 text-orange-700',
      community: 'bg-pink-50 text-pink-700',
    };
    return colors[type] || 'bg-gray-50 text-gray-700';
  };

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onClick && onClick(resource.id)}
      className="block bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{getTypeIcon(resource.type)}</span>
          <div>
            <span className={`text-xs font-semibold px-2 py-1 rounded ${getTypeColor(resource.type)}`}>
              {resource.type}
            </span>
          </div>
        </div>
        
        <ExternalLink className="w-5 h-5 text-secondary-400 group-hover:text-primary transition-colors" />
      </div>

      {/* Badges */}
      <div className="flex items-center space-x-2 mb-3">
        {resource.isNew && (
          <span className="inline-flex items-center space-x-1 px-2 py-1 bg-accent text-white text-xs font-bold rounded">
            <Sparkles className="w-3 h-3" />
            <span>NEW</span>
          </span>
        )}
        {resource.isPopular && (
          <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded">
            🔥 Popular
          </span>
        )}
        <span className={`text-xs font-semibold px-2 py-1 rounded ${getDifficultyColor(resource.difficulty)}`}>
          {resource.difficulty}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-secondary-900 mb-2 group-hover:text-primary transition-colors">
        {resource.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-secondary-600 leading-relaxed mb-4">
        {resource.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-secondary-100">
        <div className="flex items-center space-x-4 text-xs text-secondary-500">
          <div className="flex items-center space-x-1">
            <Eye className="w-4 h-4" />
            <span>{formatCompactNumber(resource.views)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{resource.estimatedTime}</span>
          </div>
        </div>
      </div>
    </a>
  );
}