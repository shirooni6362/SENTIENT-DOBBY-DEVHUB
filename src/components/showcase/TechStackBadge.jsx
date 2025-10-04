export default function TechStackBadge({ tech }) {
  // Color mapping for different technologies
  const getColor = (techName) => {
    const colors = {
      // Languages
      'Python': 'bg-blue-100 text-blue-700',
      'JavaScript': 'bg-yellow-100 text-yellow-700',
      'TypeScript': 'bg-blue-100 text-blue-600',
      'React': 'bg-cyan-100 text-cyan-700',
      
      // AI/ML
      'Dobby-70B': 'bg-orange-100 text-orange-700',
      'Fireworks API': 'bg-orange-100 text-orange-600',
      
      // Frameworks
      'Discord.js': 'bg-indigo-100 text-indigo-700',
      'Telegram API': 'bg-sky-100 text-sky-700',
      'Tailwind': 'bg-teal-100 text-teal-700',
      
      // Deployment
      'Vercel': 'bg-gray-900 text-white',
      'Netlify': 'bg-teal-100 text-teal-700',
      'Docker': 'bg-blue-100 text-blue-600',
    };
    
    return colors[techName] || 'bg-gray-100 text-gray-700';
  };

  return (
    <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${getColor(tech)}`}>
      {tech}
    </span>
  );
}