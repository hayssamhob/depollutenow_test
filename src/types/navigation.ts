export interface SubMenuItem {
  name: string;
  href: string;
  sectionId?: string;
}

export interface MenuItem {
  name: string;
  href: string;
  isSpecial?: boolean;
  subItems?: SubMenuItem[];
}
