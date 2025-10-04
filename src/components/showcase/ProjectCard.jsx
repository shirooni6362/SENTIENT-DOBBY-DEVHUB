import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getCategoryIcon, truncateText } from '../../utils/formatters';

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/showcase/${project.id}`}
      className="block bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
    >
      <div className="p-6">
        
        {/* Project Icon/Logo */}
        <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          <span className="text-3xl">
            {getCategoryIcon(project.category)}
          </span>
        </div>

        {/* Featured Badge */}
        {project.featured && (
          <span className="inline-block px-3 py-1 bg-gradient-to-r from-primary to-orange-600 text-white text-xs font-bold rounded-full mb-3">
            ⭐ Featured
          </span>
        )}

        {/* Project Name */}
        <h3 className="text-xl font-bold text-secondary-900 mb-2 group-hover:text-primary transition-colors">
          {project.name}
        </h3>

        {/* Creator */}
        <p className="text-sm text-secondary-500 mb-3">
          by {project.creator}
        </p>

        {/* One-line Description */}
        <p className="text-sm text-secondary-600 leading-relaxed mb-6 min-h-[40px]">
          {truncateText(project.description, 80)}
        </p>

        {/* View Details Button */}
        <div className="flex items-center justify-between pt-4 border-t border-secondary-100">
          <span className="text-sm font-medium text-primary group-hover:text-primary-600 transition-colors">
            View Details
          </span>
          <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}