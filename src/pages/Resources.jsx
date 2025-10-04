import { BookOpen, TrendingUp } from 'lucide-react';
import ResourceSection from '../components/resources/ResourceSection';
import { getAllCategories, getPopularResources, trackResourceView } from '../services/resourceService';

export default function Resources() {
  const categories = getAllCategories();
  const popularResources = getPopularResources(3);

  const handleResourceClick = (resourceId) => {
    trackResourceView(resourceId);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in">
            <BookOpen className="w-4 h-4" />
            <span>Learning Resources</span>
          </div>
          
          <h1 className="text-5xl font-bold text-secondary-900 mb-4 animate-fade-in">
            Resources
          </h1>
          
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto animate-fade-in">
            Everything you need to build with the Sentient ecosystem
          </p>
        </div>

        {/* Popular Resources Highlight */}
        <div className="bg-gradient-to-r from-primary/10 to-orange-500/10 rounded-2xl p-8 mb-16 animate-fade-in">
          <div className="flex items-center space-x-2 mb-6">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-secondary-900">
              Most Popular
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {popularResources.map((resource) => (
              <a
                key={resource.id}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleResourceClick(resource.id)}
                className="bg-white rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <h3 className="text-lg font-bold text-secondary-900 mb-2">
                  {resource.title}
                </h3>
                <p className="text-sm text-secondary-600 mb-3">
                  {resource.description}
                </p>
                <div className="flex items-center justify-between text-xs text-secondary-500">
                  <span>{resource.estimatedTime}</span>
                  <span className="font-semibold">{resource.views} views</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* All Resource Categories */}
        <div className="animate-fade-in">
          {categories.map((category) => (
            <ResourceSection
              key={category.id}
              category={category}
              onResourceClick={handleResourceClick}
            />
          ))}
        </div>

      </div>
    </div>
  );
}