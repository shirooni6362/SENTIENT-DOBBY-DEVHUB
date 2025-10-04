import { formatTimeAgo } from '../../utils/formatters';
import { Zap, Users, Code, Sparkles } from 'lucide-react';

export default function ActivityFeed() {
  // Mock activity data - will be replaced with real data later
  const activities = [
    {
      id: 1,
      type: 'project',
      message: 'New project added: Dobby Meme Master',
      user: 'webdev0852',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      icon: Code,
      color: 'text-primary',
      bgColor: 'bg-orange-50',
    },
    {
      id: 2,
      type: 'builder',
      message: 'New builder joined the community',
      user: 'devninja42',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      icon: Users,
      color: 'text-accent',
      bgColor: 'bg-green-50',
    },
    {
      id: 3,
      type: 'update',
      message: 'Discord Bot template updated',
      user: 'hsn',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      icon: Sparkles,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      id: 4,
      type: 'activity',
      message: '3 new projects submitted today',
      user: 'System',
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-secondary-900">Recent Activity</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-sm text-secondary-600">Live</span>
        </div>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start space-x-4 p-3 rounded-lg hover:bg-secondary-50 transition-colors"
          >
            <div className={`${activity.bgColor} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}>
              <activity.icon className={`w-5 h-5 ${activity.color}`} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm text-secondary-900 font-medium">
                {activity.message}
              </p>
              <p className="text-xs text-secondary-500 mt-1">
                {activity.user} • {formatTimeAgo(activity.timestamp)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 text-sm text-secondary-600 hover:text-primary font-medium transition-colors">
        View all activity →
      </button>
    </div>
  );
}