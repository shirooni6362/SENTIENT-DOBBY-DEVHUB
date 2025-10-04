import { useNavigate } from 'react-router-dom';
import { BookOpen, MessageCircle, Layers } from 'lucide-react';

export default function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    {
      title: 'Learn',
      description: 'Explore documentation, guides, and tutorials',
      icon: BookOpen,
      path: '/resources',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      title: 'Ask Dobby',
      description: 'Get instant help from Dobby AI assistant',
      icon: MessageCircle,
      path: '/ask-dobby',
      color: 'from-primary to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-primary',
    },
    {
      title: 'Browse Projects',
      description: 'Discover what the community is building',
      icon: Layers,
      path: '/showcase',
      color: 'from-accent to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-accent',
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {actions.map((action, index) => (
        <button
          key={index}
          onClick={() => navigate(action.path)}
          className="group bg-white rounded-xl shadow-md p-8 text-left hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-slide-up"
          style={{ animationDelay: `${index * 0.15}s` }}
        >
          <div className={`${action.bgColor} w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
            <action.icon className={`w-7 h-7 ${action.textColor}`} />
          </div>
          
          <h3 className="text-xl font-bold text-secondary-900 mb-2">
            {action.title}
          </h3>
          
          <p className="text-secondary-600 text-sm mb-4">
            {action.description}
          </p>
          
          <div className="flex items-center text-sm font-medium text-secondary-700 group-hover:text-primary transition-colors">
            Get Started
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>
      ))}
    </div>
  );
}