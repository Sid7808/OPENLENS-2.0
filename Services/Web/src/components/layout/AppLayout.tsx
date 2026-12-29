import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { authService } from '../../authService';
import { NAVIGATION_CONFIG, NAV_COPY } from '../../config/navigationConfig';
import { ROUTES_CONFIG } from '../../config/routesConfig';
import { GlobalNavbar } from './GlobalNavbar';
import { SideNav } from './SideNav';
import './AppLayout.scss';

export interface AppLayoutProps {
  badges?: Record<string, number | string>;
  notificationCount?: number;
  userRoles?: string[];
  enabledFlags?: string[];
}

export function AppLayout({
  badges,
  notificationCount = 0,
  userRoles,
  enabledFlags,
}: AppLayoutProps) {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(NAV_COPY.storageKey) === 'true';
    } catch {
      return false;
    }
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleToggleCollapse = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(NAV_COPY.storageKey, String(next));
      } catch {
        // Ignore storage quota/access errors
      }
      return next;
    });
  };

  const handleLogout = () => {
    authService.logout();
    navigate(ROUTES_CONFIG.login.path, { replace: true });
  };

  return (
    <div className={`ol-shell${collapsed ? ' is-sidebar-collapsed' : ''}`}>
      <SideNav
        sections={NAVIGATION_CONFIG}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        badges={badges}
        userRoles={userRoles}
        enabledFlags={enabledFlags}
        onCloseMobile={() => setMobileOpen(false)}
        onToggleCollapse={handleToggleCollapse}
      />

      <div className="ol-main-column">
        <GlobalNavbar
          user={user}
          notificationCount={notificationCount}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onToggleMobileMenu={() => setMobileOpen(true)}
          onToggleSidebar={handleToggleCollapse}
          onLogout={handleLogout}
        />

        <main className="ol-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}