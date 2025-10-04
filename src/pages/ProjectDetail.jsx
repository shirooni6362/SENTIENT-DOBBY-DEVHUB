import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, Twitter, Eye, Star, GitFork, Flag } from 'lucide-react';
import { getProjectById } from '../services/projectService';
import { getDifficultyColor, getCategoryIcon, formatCompactNumber, formatDate } from '../utils/formatters';
import TechStackBadge from '../components/showcase/TechStackBadge';
import SocialShare from '../components/showcase/SocialShare';
import ReportModal from '../components/showcase/ReportModal';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = getProjectById(id);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // If project not found, redirect to showcase
  if (!project) {
    return <Navigate to="/showcase" replace />;
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Back Button */}
        <Link
          to="/showcase"
          className="inline-flex items-center space-x-2 text-secondary-600 hover:text-primary mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Showcase</span>
        </Link>

        {/* Hero Section */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start space-x-6">
              {/* Project Icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-4xl">
                  {getCategoryIcon(project.category)}
                </span>
              </div>

              <div>
                {/* Featured Badge */}
                {project.featured && (
                  <span className="inline-block px-3 py-1 bg-gradient-to-r from-primary to-orange-600 text-white text-xs font-bold rounded-full mb-3">
                    ⭐ Featured Project
                  </span>
                )}

                {/* Project Name */}
                <h1 className="text-4xl font-bold text-secondary-900 mb-2">
                  {project.name}
                </h1>

                {/* Creator & Date */}
                <p className="text-lg text-secondary-600">
                  by <span className="font-semibold text-secondary-800">{project.creator}</span>
                  {' • '}
                  <span className="text-sm">{formatDate(project.dateCreated)}</span>
                </p>
              </div>
            </div>

            {/* Difficulty Badge */}
            <span className={`px-4 py-2 text-sm font-semibold rounded-full ${getDifficultyColor(project.difficulty)}`}>
              {project.difficulty}
            </span>
          </div>

          {/* Stats Bar */}
          <div className="flex items-center space-x-6 py-4 border-t border-b border-secondary-200">
            <div className="flex items-center space-x-2 text-secondary-600">
              <Eye className="w-5 h-5" />
              <span className="font-semibold">{formatCompactNumber(project.stats.views)}</span>
              <span className="text-sm">views</span>
            </div>
            {project.stats.githubStars > 0 && (
              <div className="flex items-center space-x-2 text-secondary-600">
                <Star className="w-5 h-5" />
                <span className="font-semibold">{project.stats.githubStars}</span>
                <span className="text-sm">stars</span>
              </div>
            )}
            {project.stats.forks > 0 && (
              <div className="flex items-center space-x-2 text-secondary-600">
                <GitFork className="w-5 h-5" />
                <span className="font-semibold">{project.stats.forks}</span>
                <span className="text-sm">forks</span>
              </div>
            )}
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap gap-3 mt-6">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-5 py-2.5 bg-secondary-900 text-white rounded-lg hover:bg-secondary-800 transition-colors"
              >
                <Github className="w-5 h-5" />
                <span className="font-medium">View Code</span>
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors"
              >
                <ExternalLink className="w-5 h-5" />
                <span className="font-medium">Live Demo</span>
              </a>
            )}
            {project.links.twitter && (
              <a
                href={project.links.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-5 py-2.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Twitter className="w-5 h-5" />
                <span className="font-medium">Twitter</span>
              </a>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* About Section */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-secondary-900 mb-4">
                About this Project
              </h2>
              <p className="text-secondary-700 leading-relaxed text-lg">
                {project.description}
              </p>
            </div>

            {/* Tech Stack Section */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-secondary-900 mb-4">
                Built With
              </h2>
              <div className="flex flex-wrap gap-3">
                {project.techStack.map((tech, index) => (
                  <TechStackBadge key={index} tech={tech} />
                ))}
              </div>
              
              {/* Framework Badge */}
              <div className="mt-6 pt-6 border-t border-secondary-200">
                <p className="text-sm text-secondary-600 mb-2">Framework Used:</p>
                <span className="inline-block px-4 py-2 bg-secondary-100 text-secondary-800 font-medium rounded-lg">
                  {project.framework === 'pure-api' ? 'Pure API' : 
                   project.framework === 'agent-framework' ? 'Sentient Agent Framework' :
                   project.framework === 'roma' ? 'ROMA' : 
                   'No Framework'}
                </span>
              </div>

              {/* Estimated Time */}
              <div className="mt-4">
                <p className="text-sm text-secondary-600 mb-2">Estimated Build Time:</p>
                <span className="inline-block px-4 py-2 bg-accent/10 text-accent-700 font-medium rounded-lg">
                  {project.estimatedTime}
                </span>
              </div>
            </div>

            {/* Tags Section */}
            {project.tags && project.tags.length > 0 && (
              <div className="bg-white rounded-xl shadow-md p-8">
                <h2 className="text-2xl font-bold text-secondary-900 mb-4">
                  Tags
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-secondary-100 text-secondary-700 text-sm font-medium rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Social Share */}
            <SocialShare project={project} />

            {/* Category Info */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-secondary-900 mb-4">
                Category
              </h3>
              <div className="flex items-center space-x-3">
                <span className="text-3xl">
                  {getCategoryIcon(project.category)}
                </span>
                <span className="text-lg font-medium text-secondary-700 capitalize">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Report Button */}
            <button
              onClick={() => setIsReportModalOpen(true)}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors border border-red-200"
            >
              <Flag className="w-5 h-5" />
              <span className="font-medium">Report Project</span>
            </button>
          </div>
        </div>

      </div>

      {/* Report Modal */}
      <ReportModal
        project={project}
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
      />
    </div>
  );
}