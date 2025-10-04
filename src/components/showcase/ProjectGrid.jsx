import ProjectCard from './ProjectCard';
import { PackageX } from 'lucide-react';

export default function ProjectGrid({ projects }) {
  // Empty state
  if (!projects || projects.length === 0) {
    return (
      <div className="text-center py-16">
        <PackageX className="w-16 h-16 text-secondary-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-secondary-700 mb-2">
          No projects found
        </h3>
        <p className="text-secondary-500">
          Try adjusting your filters or search terms
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}