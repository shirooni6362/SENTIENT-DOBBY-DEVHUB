import { useState } from 'react';
import { Filter, Search } from 'lucide-react';
import FilterSidebar from '../components/showcase/FilterSidebar';
import ProjectGrid from '../components/showcase/ProjectGrid';
import { useFilter } from '../hooks/useFilter';
import { getAllProjects } from '../services/projectService';

export default function Showcase() {
  const allProjects = getAllProjects();
  const { filters, filteredProjects, updateFilter, clearFilters, hasActiveFilters } = useFilter(allProjects);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 flex gap-8">
        
        {/* Sidebar */}
        <FilterSidebar
          filters={filters}
          updateFilter={updateFilter}
          clearFilters={clearFilters}
          hasActiveFilters={hasActiveFilters}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Main Content */}
        <main className="flex-1">
          
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-secondary-900 mb-2">
                  Project Showcase
                </h1>
                <p className="text-secondary-600">
                  {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} found
                </p>
              </div>

              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors"
              >
                <Filter className="w-5 h-5" />
                <span>Filters</span>
              </button>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
              <input
                type="text"
                placeholder="Search projects by name, creator, or tags..."
                value={filters.searchTerm}
                onChange={(e) => updateFilter('searchTerm', e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Active Filters Display */}
          {hasActiveFilters && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="text-sm text-secondary-600">Active filters:</span>
              {filters.category !== 'all' && (
                <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                  {filters.category}
                </span>
              )}
              {filters.difficulty !== 'all' && (
                <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                  {filters.difficulty}
                </span>
              )}
              {filters.framework !== 'all' && (
                <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                  {filters.framework}
                </span>
              )}
            </div>
          )}

          {/* Project Grid */}
          <ProjectGrid projects={filteredProjects} />
          
        </main>
      </div>
    </div>
  );
}