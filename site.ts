// Single source of truth for company details. Edit here and the whole site updates.
export const SITE = {
  name: 'Caste(sk) Security Limited',
  shortName: 'Caste(sk) Security',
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
