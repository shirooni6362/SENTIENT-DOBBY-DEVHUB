import { useState, useMemo } from 'react';
import { filterProjects } from '../services/projectService';

export function useFilter(initialProjects) {
  const [filters, setFilters] = useState({
    category: 'all',
    difficulty: 'all',
    framework: 'all',
    searchTerm: '',
  });

  // Apply filters to get filtered projects
  const filteredProjects = useMemo(() => {
    return filterProjects({
      category: filters.category,
      difficulty: filters.difficulty,
      framework: filters.framework,
      searchTerm: filters.searchTerm,
    });
  }, [filters]);

  // Update individual filter
  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      category: 'all',
      difficulty: 'all',
      framework: 'all',
      searchTerm: '',
    });
  };

  // Check if any filters are active
  const hasActiveFilters = 
    filters.category !== 'all' || 
    filters.difficulty !== 'all' || 
    filters.framework !== 'all' || 
    filters.searchTerm !== '';

  return {
    filters,
    filteredProjects,
    updateFilter,
    clearFilters,
    hasActiveFilters,
  };
}