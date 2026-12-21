// Single source of truth for company details. Edit here and the whole site updates.
export const SITE = {
  name: 'Castesk Security Limited',
  shortName: 'Castesk Security',
  hq: ['Newline Business Suites', 'Narok-Nakuru Highway', 'Narok, Kenya'],
  branches: ['Nairagie-Enkare', 'Joska'],
  phones: [
    { display: '+254 110 090 295', tel: '+254110090295' },
    { display: '+254 722 438 672', tel: '+254722438672' },
  ],
  whatsapp: 'https://wa.me/254110090295',
  quotePath: '/request-a-quote',
}

export type NavItem = { label: string; to: string; hasMenu?: boolean }

export const NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services', hasMenu: true },
  { label: 'Industries', to: '/industries' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
]

// Branch details. Add `phone`, `hours` and `services` for each branch once confirmed;
// the homepage shows only the fields that are filled in.
export type Branch = {
  name: string
  role: 'Headquarters' | 'Branch'
  address?: string[]
  phone?: { display: string; tel: string }
  hours?: string
  services?: string[]
}

export const BRANCHES: Branch[] = [
  { name: 'Narok', role: 'Headquarters', address: ['Newline Business Suites', 'Narok-Nakuru Highway', 'Narok, Kenya'] },
  { name: 'Nairagie-Enkare', role: 'Branch' },
  { name: 'Joska', role: 'Branch' },
]
