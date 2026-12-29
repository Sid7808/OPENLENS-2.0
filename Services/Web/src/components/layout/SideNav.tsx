import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { BRAND_CONFIG } from '../../config/brandConfig';
import {
  NAV_COPY,
  type NavItemConfig,
  type NavSectionConfig,
} from '../../config/navigationConfig';
import { ROUTES_CONFIG } from '../../config/routesConfig';
import { AppIcon, OpenLensLogo } from './IconRegistry';

export interface SideNavProps {
  sections: NavSectionConfig[];
  collapsed: boolean;
  mobileOpen: boolean;
  badges?: Record<string, number | string>;
  userRoles?: string[];
  enabledFlags?: string[];
  onCloseMobile: () => void;
  onToggleCollapse: () => void;
}

function isItemAllowed(
  item: NavItemConfig,
  userRoles?: string[],
  enabledFlags?: string[]
): boolean {
  if (item.requiredRoles?.length) {
    if (!userRoles?.some((role) => item.requiredRoles?.includes(role))) {
      return false;
    }
  }
  if (item.featureFlag && !enabledFlags?.includes(item.featureFlag)) {
    return false;
  }
  return true;
}

export function SideNav({
  sections,
  collapsed,
  mobileOpen,
  badges,
  userRoles,
  enabledFlags,
  onCloseMobile,
  onToggleCollapse,
}: SideNavProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleSubmenu = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filterItems = (items: NavItemConfig[]): NavItemConfig[] =>
    items
      .filter((item) => isItemAllowed(item, userRoles, enabledFlags))
      .map((item) => ({
        ...item,
        children: item.children ? filterItems(item.children) : undefined,
      }));

  const mainSections = sections
    .filter((s) => s.position === 'main')
    .map((s) => ({ ...s, items: filterItems(s.items) }))
    .filter((s) => s.items.length > 0);

  const footerSections = sections
    .filter((s) => s.position === 'footer')
    .map((s) => ({ ...s, items: filterItems(s.items) }))
    .filter((s) => s.items.length > 0);

  const renderItem = (item: NavItemConfig) => {
    const route = ROUTES_CONFIG[item.routeKey];
    const badgeValue = item.badgeKey ? badges?.[item.badgeKey] : undefined;
    const hasChildren = Boolean(item.children?.length);
    const isExpanded = Boolean(expandedIds[item.id]);

    return (
      <li key={item.id} className="ol-nav-item">
        {hasChildren && !collapsed ? (
          <>
            <button
              type="button"
              className="ol-nav-link ol-nav-group-toggle"
              onClick={() => toggleSubmenu(item.id)}
              aria-expanded={isExpanded}
            >
              <span className="ol-nav-icon">
                <AppIcon name={item.iconKey} />
              </span>
              <span className="ol-nav-label">{item.label}</span>
              <span className="ol-nav-chevron">
                <AppIcon name={isExpanded ? 'chevronDown' : 'chevronRight'} size={15} />
              </span>
            </button>
            {isExpanded && item.children && (
              <ul className="ol-nav-sublist">{item.children.map(renderItem)}</ul>
            )}
          </>
        ) : (
          <NavLink
            to={route.path}
            title={collapsed ? item.label : undefined}
            aria-label={collapsed ? item.label : undefined}
            onClick={onCloseMobile}
            className={({ isActive }) =>
              `ol-nav-link${isActive ? ' is-active' : ''}`
            }
          >
            <span className="ol-nav-icon">
              <AppIcon name={item.iconKey} />
            </span>
            {!collapsed && (
              <>
                <span className="ol-nav-label">{item.label}</span>
                {badgeValue !== undefined && badgeValue !== 0 && (
                  <span className="ol-nav-badge">{badgeValue}</span>
                )}
              </>
            )}
          </NavLink>
        )}
      </li>
    );
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="ol-sidebar-overlay"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`ol-sidebar${collapsed ? ' is-collapsed' : ''}${mobileOpen ? ' is-mobile-open' : ''}`}
        aria-label={NAV_COPY.sidebarAriaLabel}
      >
        <div className="ol-sidebar-header">
          <NavLink
            to={ROUTES_CONFIG.home.path}
            className="ol-brand"
            onClick={onCloseMobile}
            aria-label={BRAND_CONFIG.name}
          >
            <OpenLensLogo size={26} color={BRAND_CONFIG.sidebarLogoColor} />
            {!collapsed && <span className="ol-brand-name">{BRAND_CONFIG.name}</span>}
          </NavLink>

          <button
            type="button"
            className="ol-mobile-close-btn"
            onClick={onCloseMobile}
            aria-label={NAV_COPY.closeMenuLabel}
          >
            <AppIcon name="close" />
          </button>
        </div>

        <nav className="ol-sidebar-nav">
          {mainSections.map((section) => (
            <div key={section.id} className="ol-nav-section">
              {section.title && !collapsed && (
                <div className="ol-nav-section-title">{section.title}</div>
              )}
              <ul className="ol-nav-list">{section.items.map(renderItem)}</ul>
            </div>
          ))}
        </nav>

        <div className="ol-sidebar-footer">
          {footerSections.map((section) => (
            <ul key={section.id} className="ol-nav-list">
              {section.items.map(renderItem)}
            </ul>
          ))}

          <button
            type="button"
            className="ol-collapse-btn"
            onClick={onToggleCollapse}
            aria-label={collapsed ? NAV_COPY.expandLabel : NAV_COPY.collapseLabel}
            title={collapsed ? NAV_COPY.expandLabel : NAV_COPY.collapseLabel}
          >
            <AppIcon name="panelLeft" />
            {!collapsed && <span>{NAV_COPY.collapseLabel}</span>}
          </button>
        </div>
      </aside>
    </>
  );
}