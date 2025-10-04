import { Rocket, TrendingUp } from 'lucide-react';
import HeroStats from '../components/dashboard/HeroStats';
import QuickActions from '../components/dashboard/QuickActions';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import { getTrendingProjects } from '../services/projectService';
import statsData from '../data/stats.json';
import { APP_INFO } from '../config/app.config';
import { formatCompactNumber } from '../utils/formatters';
import { Link } from 'react-router-dom';

export default function Home() {
  const stats = statsData.overview;
  const trendingProjects = getTrendingProjects(3);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in">
            <Rocket className="w-4 h-4" />
            <span>Welcome to the Sentient Community Hub</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6 animate-fade-in">
            {APP_INFO.name}
          </h1>
          
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto mb-8 animate-fade-in">
            {APP_INFO.tagline}
          </p>
          
          <p className="text-secondary-500 max-w-3xl mx-auto animate-fade-in">
            {APP_INFO.description}
          </p>
        </div>

        {/* Community Pulse Stats */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-secondary-900 mb-2">
              Community Pulse
            </h2>
            <p className="text-secondary-600">
              Real-time stats from the Sentient ecosystem
            </p>
          </div>
          
          <HeroStats stats={stats} />
        </div>

        {/* Quick Actions */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-secondary-900 mb-2">
              What would you like to do?
            </h2>
            <p className="text-secondary-600">
              Choose your path to get started
            </p>
          </div>
          
          <QuickActions />
        </div>

        {/* Two Column Layout: Trending + Activity */}
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Trending Projects */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-bold text-secondary-900">
                    Trending Projects
                  </h3>
                </div>
                <Link
                  to="/showcase"
                  className="text-sm text-primary hover:text-primary-600 font-medium transition-colors"
                >
                  View All →
                </Link>
              </div>

              <div className="space-y-4">
                {trendingProjects.map((project, index) => (
                  <Link
                    key={project.id}
                    to={`/showcase`}
                    className="block p-4 rounded-lg border border-secondary-200 hover:border-primary hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="text-2xl font-bold text-secondary-300">
                            #{index + 1}
                          </span>
                          <h4 className="text-lg font-semibold text-secondary-900">
                            {project.name}
                          </h4>
                        </div>
                        <p className="text-sm text-secondary-600 mb-3">
                          {project.description.slice(0, 100)}...
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-secondary-500">
                          <span>👤 {project.creator}</span>
                          <span>👁️ {formatCompactNumber(project.stats.views)} views</span>
                          <span>⭐ {project.stats.githubStars} stars</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="lg:col-span-1">
            <ActivityFeed />
          </div>
        </div>

      </div>
    </div>
  );
}