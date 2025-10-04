import { formatCompactNumber } from '../../utils/formatters';

export default function HeroStats({ stats }) {
  const statItems = [
    {
      label: 'Total Projects',
      value: stats.totalProjects,
      icon: '🎨',
      color: 'from-primary to-orange-600',
    },
    {
      label: 'Active Builders',
      value: stats.activeBuilders,
      icon: '👥',
      color: 'from-accent to-green-600',
    },
    {
      label: 'Frameworks',
      value: stats.totalFrameworks,
      icon: '⚙️',
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'API Calls Today',
      value: formatCompactNumber(stats.apiCallsToday),
      icon: '⚡',
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {statItems.map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow animate-fade-in"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-3xl">{item.icon}</span>
            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${item.color}`} />
          </div>
          <div className="text-3xl font-bold text-secondary-900 mb-1">
            {item.value}
          </div>
          <div className="text-sm text-secondary-600">{item.label}</div>
        </div>
      ))}
    </div>
  );
}