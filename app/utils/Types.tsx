export interface NavLink {
  label: string;
  href: string;
  premium?: boolean;
  disabled?: boolean;
}
export interface NavSection {
  id: string;
  label: string;
  links: NavLink[];
}

export interface NavMenuItem {
  
  id: string;
  label: string;
  href?: string;
  sections?: NavSection[];
  isSubscribed?: boolean;
  premium?: boolean;
  disabled?: boolean;
  panelWidth?: string;
  align?: "left" | "right";
}

