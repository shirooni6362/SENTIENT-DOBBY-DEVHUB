// All application routes
export const ROUTES = {
  HOME: '/',
  RESOURCES: '/resources',
  ASK_DOBBY: '/ask-dobby',
  SHOWCASE: '/showcase',
  PROJECT_DETAIL: '/showcase/:id',
  NOT_FOUND: '*',
};

// Navigation items
export const NAV_ITEMS = [
  { name: 'Home', path: ROUTES.HOME },
  { name: 'Resources', path: ROUTES.RESOURCES },
  { name: 'Ask Dobby', path: ROUTES.ASK_DOBBY },
  { name: 'Showcase', path: ROUTES.SHOWCASE },
];