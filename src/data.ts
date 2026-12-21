import {
  Building2,
  CalendarDays,
  Cpu,
  Factory,
  Hotel,
  KeyRound,
  Landmark,
  LifeBuoy,
  Mountain,
  PawPrint,
  Route,
  ShieldCheck,
  Truck,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { SITE } from './site'

export type Service = {
  slug: string
  title: string
  short: string
  icon: LucideIcon
  image: string
  imageAlt: string
}

export const SERVICES: Service[] = [
  {
    slug: 'manned-guarding-patrol',
    title: 'Manned Guarding & Patrol',
    short: 'Residential, commercial, industrial, diplomatic and NGO guarding, with mobile patrols and 24/7 mobile response.',
    icon: ShieldCheck,
    image: '/images/manned-guarding.jpg',
    imageAlt: 'A uniformed Castesk Security guard on duty',
  },
  {
    slug: 'k9-security',
    title: 'K9 Security',
    short: 'Trained security dogs for site protection, event security and specialized guarding operations.',
    icon: PawPrint,
    image: '/images/k9-security.jpg',
    imageAlt: 'Castesk Security K9 handler with a security dog',
  },
  {
    slug: 'technical-integrated-security',
    title: 'Technical & Integrated Security',
    short: 'Alarm systems, tracking solutions, remote offsite monitoring and security systems integration.',
    icon: Cpu,
    image: '/images/technical-security.jpg',
    imageAlt: 'Technical security systems',
  },
  {
    slug: 'cash-journey-management',
    title: 'Cash & Journey Management',
    short: 'Cash security solutions, journey management, travel risk management and route security planning.',
    icon: Route,
    image: '/images/cash-journey.jpg',
    imageAlt: 'Castesk Security Company vehicle with contact details',
  },
  {
    slug: 'facilities-specialized-support',
    title: 'Facilities & Specialized Support',
    short: 'VIP protection, security training, consulting, crisis management and remote-site medical and fire rescue support.',
    icon: LifeBuoy,
    image: '/images/specialized-support.jpg',
    imageAlt: 'Castesk Security personnel in reflective safety vests',
  },
]

export type Industry = { title: string; text: string; icon: LucideIcon }

export const INDUSTRIES: Industry[] = [
  { title: 'Residential Properties', text: 'Homes, estates and residential compounds.', icon: KeyRound },
  { title: 'Commercial Businesses', text: 'Offices, retail and business premises.', icon: Building2 },
  { title: 'Industrial Facilities', text: 'Plants, warehouses and industrial sites.', icon: Factory },
  { title: 'Hotels & Hospitality', text: 'Hotels, lodges and hospitality venues.', icon: Hotel },
  { title: 'Diplomatic Organizations', text: 'Missions and diplomatic premises.', icon: Landmark },
  { title: 'NGOs & Institutions', text: 'NGO offices, compounds and institutions.', icon: Users },
  { title: 'Events & Public Gatherings', text: 'Security for events and large gatherings.', icon: CalendarDays },
  { title: 'Remote & Specialized Sites', text: 'Sites that need tailored, on-the-ground support.', icon: Mountain },
  { title: 'Transport & Journey Management', text: 'Safer movement of people and cash.', icon: Truck },
]

export const LEADERS = [
  { name: 'David Monoru Nkurumah', title: 'Founder, Chairman & CEO', initials: 'DN' },
  { name: 'Elizabeth Wanjiru Maina', title: 'President & Commercial Director', initials: 'EM' },
  { name: 'Erastus Lemiso Kimiti', title: 'Country Director – Kenya', initials: 'EK' },
]

const phoneList = SITE.phones.map((p) => p.display).join(' or ')

export const FAQS = [
  {
    q: 'What types of security services do you provide?',
    a: 'We offer manned guarding and patrol, K9 security, technical and integrated security, cash and journey management, and facilities and specialized support.',
  },
  {
    q: 'Can you provide security for residential and commercial properties?',
    a: 'Yes. Our manned guarding covers residential, commercial, industrial, diplomatic and NGO sites, with mobile patrols and 24/7 mobile response.',
  },
  {
    q: 'Do you provide K9 security?',
    a: 'Yes. We provide trained security dogs for site protection, event security and specialized guarding operations.',
  },
  {
    q: 'How can I request a security quotation?',
    a: `Use the Request a Security Quote form, or call us on ${phoneList}. You can also message us on WhatsApp.`,
  },
  {
    q: 'Where does the company operate?',
    a: 'Our headquarters is in Narok, with branches at Nairagie-Enkare and Joska. We serve clients across Kenya.',
  },
  {
    q: 'How can I contact your team?',
    a: `Call ${phoneList}, message us on WhatsApp, or use the contact page.`,
  },
]
