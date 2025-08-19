export interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  children?: MenuItem[];
  badge?: string | number;
  disabled?: boolean;
  hidden?: boolean;
  onClick?: () => void;
  className?: string;
}

export interface MenuSection {
  id: string;
  title?: string;
  items: MenuItem[];
  collapsible?: boolean;
  defaultExpanded?: boolean;
}

export interface SidebarConfig {
  sections: MenuSection[];
  expandableByDefault?: boolean;
  showSectionTitles?: boolean;
}