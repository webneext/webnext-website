/**
 * Single source of truth for company-level facts.
 *
 * RULE: only put verified information here. Anything `null` or empty is hidden
 * from the interface automatically (footer, contact page, structured data).
 * Add the real value and it appears everywhere it is used.
 */

export interface SocialLink {
  label: 'LinkedIn' | 'GitHub' | 'X' | 'Instagram'
  href: string
}

export interface SiteConfig {
  name: string
  tagline: string
  description: string
  /** Canonical origin without trailing slash. Comes from VITE_SITE_URL. */
  url: string
  /** Verified business email, e.g. 'hello@yourdomain.com'. Null until confirmed. */
  email: string | null
  /** Verified phone in international format. Null until confirmed. */
  phone: string | null
  /** Verified postal or city/country line. Null until confirmed. */
  location: string | null
  /** Only add profiles that exist and are public. */
  socials: SocialLink[]
  /** Last review date shown on legal pages (ISO). Update when text is reviewed by counsel. */
  legalUpdated: string
}

const envUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '')

export const site: SiteConfig = {
  name: 'Webnext',
  tagline: 'Turning Ideas Into Powerful Digital Solutions.',
  description:
    'Webnext is a software development and digital solutions studio. We design and build websites, custom software, SaaS products and AI automation for businesses in India and worldwide.',
  url: envUrl && envUrl.length > 0 ? envUrl : 'https://www.example.com',
  email: null,
  phone: null,
  location: null,
  socials: [],
  legalUpdated: '2026-12-02',
}

export interface NavItem {
  label: string
  to: string
}

export const mainNav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const legalNav: NavItem[] = [
  { label: 'Privacy policy', to: '/privacy-policy' },
  { label: 'Terms', to: '/terms' },
]
