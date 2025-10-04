// Project categories
export const CATEGORIES = [
  { value: 'all', label: 'All Categories' },
  { value: 'bots', label: 'Bots', icon: '🤖' },
  { value: 'games', label: 'Games', icon: '🎮' },
  { value: 'tools', label: 'Tools', icon: '🔧' },
  { value: 'trading', label: 'Trading', icon: '💹' },
  { value: 'educational', label: 'Educational', icon: '🎓' },
  { value: 'creative', label: 'Creative', icon: '🎨' },
];

// Difficulty levels
export const DIFFICULTY_LEVELS = [
  { value: 'all', label: 'All Levels' },
  { value: 'beginner', label: 'Beginner', color: 'green' },
  { value: 'intermediate', label: 'Intermediate', color: 'yellow' },
  { value: 'advanced', label: 'Advanced', color: 'red' },
];

// Tech stack options
export const TECH_STACK = {
  languages: ['Python', 'JavaScript', 'TypeScript', 'React'],
  frameworks: ['Agent Framework', 'ROMA', 'OpenDeepSearch', 'Discord.js', 'Telegram API'],
  ai: ['Dobby-70B', 'Fireworks API'],
  deployment: ['Vercel', 'Render', 'Railway', 'Netlify', 'Docker'],
};

// Framework types
export const FRAMEWORKS = [
  { value: 'all', label: 'All Frameworks' },
  { value: 'agent-framework', label: 'Sentient Agent Framework' },
  { value: 'roma', label: 'ROMA' },
  { value: 'pure-api', label: 'Pure API' },
  { value: 'none', label: 'No Framework' },
];

// Sort options for showcase
export const SORT_OPTIONS = [
  { value: 'recent', label: 'Most Recent' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'name', label: 'Name (A-Z)' },
];

// Status types
export const STATUS_TYPES = {
  ACTIVE: 'active',
  ARCHIVED: 'archived',
  FEATURED: 'featured',
};