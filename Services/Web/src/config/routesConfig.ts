export type RouteKey =
  | 'login'
  | 'home'
  | 'dataSources'
  | 'dashboards'
  | 'insights'
  | 'queries'
  | 'alerts'
  | 'settings'
  | 'profile';

export interface RouteMeta {
  path: string;
  title: string;
  breadcrumb: string;
  isPublic?: boolean;
}

export const ROUTES_CONFIG: Record<RouteKey, RouteMeta> = {
  login: {
    path: '/login',
    title: 'Sign in',
    breadcrumb: 'Sign in',
    isPublic: true,
  },
  home: {
    path: '/home',
    title: 'Overview',
    breadcrumb: 'Overview',
  },
  dataSources: {
    path: '/data-sources',
    title: 'Data Sources',
    breadcrumb: 'Data Sources',
  },
  dashboards: {
    path: '/dashboards',
    title: 'Dashboards',
    breadcrumb: 'Dashboards',
  },
  insights: {
    path: '/insights',
    title: 'AI Insights',
    breadcrumb: 'AI Insights',
  },
  queries: {
    path: '/queries',
    title: 'Queries',
    breadcrumb: 'Queries',
  },
  alerts: {
    path: '/alerts',
    title: 'Alerts',
    breadcrumb: 'Alerts',
  },
  settings: {
    path: '/settings',
    title: 'Settings',
    breadcrumb: 'Settings',
  },
  profile: {
    path: '/profile',
    title: 'Profile',
    breadcrumb: 'Profile',
  },
};