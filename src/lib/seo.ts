import { useEffect } from 'react'
import { site } from '@/data/site'

export interface SeoOptions {
  /** Page title without the site suffix. Omit for the home page. */
  title?: string
  description: string
  /** Route path starting with '/'. */
  path: string
  noindex?: boolean
  /** Optional structured data objects, serialised as JSON-LD. */
  jsonLd?: Array<Record<string, unknown>>
}

const OG_IMAGE_PATH = '/og-image.png'

function setMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function setJsonLd(items: Array<Record<string, unknown>> | undefined): void {
  document.head.querySelectorAll('script[data-seo-jsonld]').forEach((n) => n.remove())
  items?.forEach((item) => {
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.setAttribute('data-seo-jsonld', '')
    // JSON.stringify output placed in a script's text node is not parsed as HTML; escape '<' defensively.
    el.text = JSON.stringify(item).replace(/</g, '\\u003c')
    document.head.appendChild(el)
  })
}

/** Updates document title, description, canonical, Open Graph and Twitter tags for the current route. */
export function useSeo({ title, description, path, noindex, jsonLd }: SeoOptions): void {
  const jsonKey = jsonLd ? JSON.stringify(jsonLd) : ''
  useEffect(() => {
    const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline.replace(/\.$/, '')}`
    const url = `${site.url}${path === '/' ? '' : path}`
    const image = `${site.url}${OG_IMAGE_PATH}`

    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    setCanonical(url)

    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', site.name)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', image)
    setMeta('property', 'og:image:width', '1200')
    setMeta('property', 'og:image:height', '630')
    setMeta('property', 'og:locale', 'en_IN')

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', image)

    setJsonLd(jsonLd)
    // jsonKey stands in for the jsonLd object identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, path, noindex, jsonKey])
}

export const organizationJsonLd = (): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  description: site.description,
  slogan: site.tagline,
  ...(site.email ? { email: site.email } : {}),
  ...(site.phone ? { telephone: site.phone } : {}),
  ...(site.socials.length ? { sameAs: site.socials.map((s) => s.href) } : {}),
})
