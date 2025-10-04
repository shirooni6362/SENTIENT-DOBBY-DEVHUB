import resourcesData from '../data/resources.json';

/**
 * Get all resource categories
 */
export function getAllCategories() {
  return resourcesData.categories;
}

/**
 * Get resources by category ID
 */
export function getResourcesByCategory(categoryId) {
  const category = resourcesData.categories.find(c => c.id === categoryId);
  return category ? category.resources : [];
}

/**
 * Get all resources (flattened)
 */
export function getAllResources() {
  return resourcesData.categories.flatMap(category => 
    category.resources.map(resource => ({
      ...resource,
      categoryId: category.id,
      categoryName: category.name,
    }))
  );
}

/**
 * Get popular resources
 */
export function getPopularResources(limit = 5) {
  return getAllResources()
    .filter(r => r.isPopular)
    .sort((a, b) => b.views - a.views)
    .slice(0, limit);
}

/**
 * Get new resources
 */
export function getNewResources() {
  return getAllResources().filter(r => r.isNew);
}

/**
 * Track resource view (increment view count)
 */
export function trackResourceView(resourceId) {
  // In a real app, this would update the backend
  console.log(`Resource viewed: ${resourceId}`);
  // For now, just log it
}