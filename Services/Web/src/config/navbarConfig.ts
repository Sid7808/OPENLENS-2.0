import type { IconKey } from './navigationConfig';
import type { RouteKey } from './routesConfig';

export type NavbarActionKey = 'logout';

export interface UserMenuItemConfig {
  id: string;
  label: string;
  iconKey: IconKey;
  routeKey?: RouteKey;
  actionKey?: NavbarActionKey;
  danger?: boolean;
}

export const NAVBAR_CONFIG = {
  ariaLabel: 'Global navigation bar',
  breadcrumbs: {
    enabled: true,
    ariaLabel: 'Breadcrumb',
    separator: '/',
    rootRouteKey: 'home' as RouteKey,
  },
  search: {
    enabled: true,
    placeholder: 'Search datasets, dashboards, queries...',
    shortcutLabel: 'Ctrl K',
    ariaLabel: 'Global search',
  },
  notifications: {
    enabled: true,
    ariaLabel: 'Notifications',
    maxDisplayCount: 99,
  },
  user: {
    menuAriaLabel: 'User menu',
    fallbackName: 'User',
    fallbackEmail: 'No email',
    fallbackInitial: 'U',
  },
  userMenu: [
    { id: 'profile', label: 'Profile', iconKey: 'user', routeKey: 'profile' },
    { id: 'settings', label: 'Settings', iconKey: 'settings', routeKey: 'settings' },
    { id: 'logout', label: 'Sign out', iconKey: 'logout', actionKey: 'logout', danger: true },
  ] as UserMenuItemConfig[],
} as const;