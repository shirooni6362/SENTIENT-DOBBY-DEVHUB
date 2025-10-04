import ResourceCard from './ResourceCard';

export default function ResourceSection({ category, onResourceClick }) {
  return (
    <section className="mb-12">
      {/* Category Header */}
      <div className="flex items-center space-x-3 mb-6">
        <span className="text-4xl">{category.icon}</span>
        <div>
          <h2 className="text-2xl font-bold text-secondary-900">
            {category.name}
          </h2>
          <p className="text-sm text-secondary-600">{category.description}</p>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.resources.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            onClick={onResourceClick}
          />
        ))}
      </div>
    </section>
  );
}