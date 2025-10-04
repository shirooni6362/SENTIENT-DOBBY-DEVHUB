// Feature flags for easy enable/disable
export const FEATURE_FLAGS = {
  // Core features
  showcaseFilters: true,
  showcaseSearch: true,
  
  // AI features
  chatStreaming: true,
  chatHistory: true,
  quickQuestions: true,
  
  // Analytics
  viewTracking: true,
  pageAnalytics: true,
  
  // UI features
  darkMode: false, // Coming in v2
  animations: true,
  mobileOptimization: true,
  
  // Advanced features (for future)
  userSubmissions: false,
  githubIntegration: false,
  inspirationEngine: false,
};

// Check if a feature is enabled
export function isFeatureEnabled(featureName) {
  return FEATURE_FLAGS[featureName] ?? false;
}