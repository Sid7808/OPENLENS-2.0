import {
  Bell,
  ChevronDown,
  ChevronRight,
  Database,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeft,
  Search,
  Settings,
  Sparkles,
  Terminal,
  User,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { IconKey } from '../../config/navigationConfig';

const ICON_MAP: Record<IconKey, LucideIcon> = {
  home: Home,
  database: Database,
  dashboard: LayoutDashboard,
  sparkles: Sparkles,
  terminal: Terminal,
  bell: Bell,
  settings: Settings,
  user: User,
  logout: LogOut,
  search: Search,
  menu: Menu,
  panelLeft: PanelLeft,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  close: X,
};

interface IconProps {
  name: IconKey;
  size?: number;
}

export function AppIcon({ name, size = 18 }: IconProps) {
  const Icon = ICON_MAP[name];
  return <Icon size={size} strokeWidth={1.85} aria-hidden="true" />;
}

/* Custom OpenLens brand mark (kept as SVG since icon libraries don't include brand logos) */
export function OpenLensLogo({ size = 24, color }: { size?: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2L20.6603 7V17L12 22L3.33975 17V7L12 2Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="2" />
      <circle cx="12" cy="12" r="1.5" fill={color} />
    </svg>
  );
}