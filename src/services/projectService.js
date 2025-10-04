import projectsData from '../data/projects.json';

/**
 * Get all projects
 */
export function getAllProjects() {
  return projectsData.projects;
}

/**
 * Get project metadata and stats
 */
export function getProjectMetadata() {
  return projectsData.metadata;
}

/**
 * Get project by ID
 */
export function getProjectById(id) {
  return projectsData.projects.find(p => p.id === id);
}

/**
 * Filter projects by criteria
 */
export function filterProjects({ category, difficulty, framework, searchTerm }) {
  let filtered = [...projectsData.projects];

  // Filter by category
  if (category && category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  // Filter by difficulty
  if (difficulty && difficulty !== 'all') {
    filtered = filtered.filter(p => p.difficulty === difficulty);
  }

  // Filter by framework
  if (framework && framework !== 'all') {
    filtered = filtered.filter(p => p.framework === framework);
  }

  // Search filter
  if (searchTerm && searchTerm.trim()) {
    const term = searchTerm.toLowerCase().trim();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term) ||
      p.creator.toLowerCase().includes(term) ||
      p.tags.some(tag => tag.toLowerCase().includes(term)) ||
      p.techStack.some(tech => tech.toLowerCase().includes(term))
    );
  }

  return filtered;
}

/**
 * Get featured projects
 */
export function getFeaturedProjects() {
  return projectsData.projects.filter(p => p.featured);
}

/**
 * Get projects by category with counts
 */
export function getProjectsByCategory() {
  const byCategory = {};
  
  projectsData.projects.forEach(project => {
    if (!byCategory[project.category]) {
      byCategory[project.category] = [];
    }
    byCategory[project.category].push(project);
  });

  return byCategory;
}

/**
 * Get trending/most viewed projects
 */
export function getTrendingProjects(limit = 6) {
  return [...projectsData.projects]
    .sort((a, b) => b.stats.views - a.stats.views)
    .slice(0, limit);
}

/**
 * Sort projects
 */
export function sortProjects(projects, sortBy = 'recent') {
  const sorted = [...projects];
  
  switch (sortBy) {
    case 'recent':
      return sorted.sort((a, b) => 
        new Date(b.dateCreated) - new Date(a.dateCreated)
      );
    case 'popular':
      return sorted.sort((a, b) => b.stats.views - a.stats.views);
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    default:
      return sorted;
  }
}

/**
 * Get project count by category
 */
export function getCategoryCounts() {
  return projectsData.metadata.categoryCounts;
}

// Test function - logs first project to console
export function testProjectService() {
  const allProjects = getAllProjects();
  console.log('📦 Project Service Test:');
  console.log('Total projects:', allProjects.length);
  console.log('First project:', allProjects[0]);
  console.log('Metadata:', getProjectMetadata());
  return allProjects.length > 0;
}