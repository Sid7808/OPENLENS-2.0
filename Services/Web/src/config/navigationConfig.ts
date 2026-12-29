import type { RouteKey } from './routesConfig';

export type IconKey =
  | 'home'
  | 'database'
  | 'dashboard'
  | 'sparkles'
  | 'terminal'
  | 'bell'
  | 'settings'
  | 'user'
  | 'logout'
  | 'search'
  | 'menu'
  | 'panelLeft'
  | 'chevronDown'
  | 'chevronRight'
  | 'close';

export interface NavItemConfig {
  id: string;
  label: string;
  routeKey: RouteKey;
  iconKey: IconKey;
  badgeKey?: string;
  requiredRoles?: string[];
  featureFlag?: string;
  children?: NavItemConfig[];
}

export interface NavSectionConfig {
  id: string;
  title?: string;
  position: 'main' | 'footer';
  items: NavItemConfig[];
}

export const NAV_COPY = {
  storageKey: 'openlens_sidebar_collapsed',
  sidebarAriaLabel: 'Primary navigation',
  collapseLabel: 'Collapse sidebar',
  expandLabel: 'Expand sidebar',
  openMenuLabel: 'Open navigation menu',
  closeMenuLabel: 'Close navigation menu',
} as const;

export const NAVIGATION_CONFIG: NavSectionConfig[] = [
  {
    id: 'workspace',
    title: 'Workspace',
    position: 'main',
    items: [
      { id: 'home', label: 'Overview', routeKey: 'home', iconKey: 'home' },
      { id: 'data-sources', label: 'Data Sources', routeKey: 'dataSources', iconKey: 'database' },
      { id: 'dashboards', label: 'Dashboards', routeKey: 'dashboards', iconKey: 'dashboard' },
    ],
  },
  {
    id: 'intelligence',
    title: 'Intelligence',
    position: 'main',
    items: [
      { id: 'insights', label: 'AI Insights', routeKey: 'insights', iconKey: 'sparkles', badgeKey: 'insights' },
      { id: 'queries', label: 'Queries', routeKey: 'queries', iconKey: 'terminal' },
      { id: 'alerts', label: 'Alerts', routeKey: 'alerts', iconKey: 'bell', badgeKey: 'alerts' },
    ],
  },
  {
    id: 'system',
    position: 'footer',
    items: [
      { id: 'settings', label: 'Settings', routeKey: 'settings', iconKey: 'settings' },
    ],
  },
];