import { X, Filter } from 'lucide-react';
import { CATEGORIES, DIFFICULTY_LEVELS, FRAMEWORKS } from '../../utils/constants';
import { getCategoryIcon } from '../../utils/formatters';

export default function FilterSidebar({ 
  filters, 
  updateFilter, 
  clearFilters, 
  hasActiveFilters,
  isOpen,
  onClose 
}) {
  const handleCategoryClick = (value) => {
    updateFilter('category', value);
  };

  const handleDifficultyClick = (value) => {
    updateFilter('difficulty', value);
  };

  const handleFrameworkClick = (value) => {
    updateFilter('framework', value);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed lg:sticky top-0 left-0 h-screen w-72 bg-white shadow-lg z-50 
          transition-transform duration-300 overflow-y-auto
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          lg:top-24 lg:h-[calc(100vh-6rem)]
        `}
      >
        <div className="p-6">
          
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-bold text-secondary-900">Filters</h2>
            </div>
            
            {/* Close button (mobile only) */}
            <button
              onClick={onClose}
              className="lg:hidden p-2 hover:bg-secondary-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="w-full mb-6 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors"
            >
              Clear all filters
            </button>
          )}

          {/* Categories */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-secondary-700 mb-3 uppercase tracking-wide">
              Category
            </h3>
            <div className="space-y-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category.value}
                  onClick={() => handleCategoryClick(category.value)}
                  className={`
                    w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium
                    transition-all duration-200
                    ${filters.category === category.value
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-secondary-50 text-secondary-700 hover:bg-secondary-100'
                    }
                  `}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">
                      {category.icon || getCategoryIcon(category.value)}
                    </span>
                    <span>{category.label}</span>
                  </div>
                  {filters.category === category.value && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-secondary-700 mb-3 uppercase tracking-wide">
              Difficulty
            </h3>
            <div className="space-y-2">
              {DIFFICULTY_LEVELS.map((level) => (
                <button
                  key={level.value}
                  onClick={() => handleDifficultyClick(level.value)}
                  className={`
                    w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium
                    transition-all duration-200
                    ${filters.difficulty === level.value
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-secondary-50 text-secondary-700 hover:bg-secondary-100'
                    }
                  `}
                >
                  <span>{level.label}</span>
                  {filters.difficulty === level.value && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Framework */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-secondary-700 mb-3 uppercase tracking-wide">
              Framework
            </h3>
            <div className="space-y-2">
              {FRAMEWORKS.map((framework) => (
                <button
                  key={framework.value}
                  onClick={() => handleFrameworkClick(framework.value)}
                  className={`
                    w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium
                    transition-all duration-200
                    ${filters.framework === framework.value
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-secondary-50 text-secondary-700 hover:bg-secondary-100'
                    }
                  `}
                >
                  <span className="text-left">{framework.label}</span>
                  {filters.framework === framework.value && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>

        </div>
      </aside>
    </>
  );
}