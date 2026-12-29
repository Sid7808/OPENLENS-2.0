import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import type { AuthUser } from '../../authService';
import { NAVBAR_CONFIG, type UserMenuItemConfig } from '../../config/navbarConfig';
import { NAV_COPY } from '../../config/navigationConfig';
import { ROUTES_CONFIG } from '../../config/routesConfig';
import { AppIcon } from './IconRegistry';

export interface GlobalNavbarProps {
  user: AuthUser | null;
  notificationCount?: number;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  onNotificationsClick?: () => void;
  onToggleMobileMenu: () => void;
  onToggleSidebar: () => void;
  onLogout: () => void;
}

function getInitials(name: string | undefined, fallback: string): string {
  const trimmed = name?.trim();
  if (!trimmed) return fallback;
  return trimmed
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function GlobalNavbar({
  user,
  notificationCount = 0,
  searchQuery = '',
  onSearchChange,
  onNotificationsClick,
  onToggleMobileMenu,
  onToggleSidebar,
  onLogout,
}: GlobalNavbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeRoute = useMemo(() => {
    const entries = Object.values(ROUTES_CONFIG);
    return entries.find((route) => location.pathname.startsWith(route.path));
  }, [location.pathname]);

  const rootRoute = ROUTES_CONFIG[NAVBAR_CONFIG.breadcrumbs.rootRouteKey];
  const displayName = user?.name || NAVBAR_CONFIG.user.fallbackName;
  const displayEmail = user?.email || NAVBAR_CONFIG.user.fallbackEmail;
  const initials = getInitials(user?.name, NAVBAR_CONFIG.user.fallbackInitial);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleMenuItemClick = (item: UserMenuItemConfig) => {
    setMenuOpen(false);
    if (item.actionKey === 'logout') {
      onLogout();
      return;
    }
    if (item.routeKey) {
      navigate(ROUTES_CONFIG[item.routeKey].path);
    }
  };

  const formattedCount =
    notificationCount > NAVBAR_CONFIG.notifications.maxDisplayCount
      ? `${NAVBAR_CONFIG.notifications.maxDisplayCount}+`
      : String(notificationCount);

  return (
    <header className="ol-navbar" aria-label={NAVBAR_CONFIG.ariaLabel}>
      {/* Left: toggles & breadcrumbs */}
      <div className="ol-navbar-left">
        <button
          type="button"
          className="ol-icon-btn ol-mobile-menu-btn"
          onClick={onToggleMobileMenu}
          aria-label={NAV_COPY.openMenuLabel}
        >
          <AppIcon name="menu" />
        </button>

        <button
          type="button"
          className="ol-icon-btn ol-desktop-toggle-btn"
          onClick={onToggleSidebar}
          aria-label={NAV_COPY.collapseLabel}
        >
          <AppIcon name="panelLeft" />
        </button>

        {NAVBAR_CONFIG.breadcrumbs.enabled && (
          <nav className="ol-breadcrumbs" aria-label={NAVBAR_CONFIG.breadcrumbs.ariaLabel}>
            <Link to={rootRoute.path} className="ol-breadcrumb-link">
              {rootRoute.breadcrumb}
            </Link>
            {activeRoute && activeRoute.path !== rootRoute.path && (
              <>
                <span className="ol-breadcrumb-sep" aria-hidden="true">
                  {NAVBAR_CONFIG.breadcrumbs.separator}
                </span>
                <span className="ol-breadcrumb-current">{activeRoute.breadcrumb}</span>
              </>
            )}
          </nav>
        )}
      </div>

      {/* Center: global search */}
      {NAVBAR_CONFIG.search.enabled && (
        <div className="ol-navbar-center">
          <div className="ol-search-box">
            <span className="ol-search-icon">
              <AppIcon name="search" size={16} />
            </span>
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder={NAVBAR_CONFIG.search.placeholder}
              aria-label={NAVBAR_CONFIG.search.ariaLabel}
              className="ol-search-input"
            />
            <kbd className="ol-search-kbd">{NAVBAR_CONFIG.search.shortcutLabel}</kbd>
          </div>
        </div>
      )}

      {/* Right: notifications & user menu */}
      <div className="ol-navbar-right">
        {NAVBAR_CONFIG.notifications.enabled && (
          <button
            type="button"
            className="ol-icon-btn ol-notif-btn"
            onClick={onNotificationsClick}
            aria-label={NAVBAR_CONFIG.notifications.ariaLabel}
          >
            <AppIcon name="bell" />
            {notificationCount > 0 && (
              <span className="ol-notif-badge">{formattedCount}</span>
            )}
          </button>
        )}

        <div className="ol-user-menu-wrapper" ref={menuRef}>
          <button
            type="button"
            className="ol-user-trigger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-label={NAVBAR_CONFIG.user.menuAriaLabel}
          >
            <span className="ol-avatar">{initials}</span>
            <span className="ol-user-name">{displayName}</span>
            <AppIcon name="chevronDown" size={15} />
          </button>

          {menuOpen && (
            <div className="ol-user-dropdown" role="menu">
              <div className="ol-dropdown-header">
                <div className="ol-dropdown-name">{displayName}</div>
                <div className="ol-dropdown-email">{displayEmail}</div>
              </div>
              <div className="ol-dropdown-divider" />
              {NAVBAR_CONFIG.userMenu.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  onClick={() => handleMenuItemClick(item)}
                  className={`ol-dropdown-item${item.danger ? ' is-danger' : ''}`}
                >
                  <AppIcon name={item.iconKey} size={16} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}