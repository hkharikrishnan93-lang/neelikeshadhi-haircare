export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image?: string;
  badge?: string;
}

export interface Benefit {
  icon: string;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}
