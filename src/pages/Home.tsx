import { FeaturedWork } from '@/components/sections/FeaturedWork'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { Founders } from '@/components/sections/Founders'
import { Hero } from '@/components/sections/Hero'
import { Intro } from '@/components/sections/Intro'
import { Process } from '@/components/sections/Process'
import { Services } from '@/components/sections/Services'
import { Testimonials } from '@/components/sections/Testimonials'
import { Why } from '@/components/sections/Why'
import { site } from '@/data/site'
import { organizationJsonLd, useSeo } from '@/lib/seo'

export default function Home() {
  useSeo({
    description: site.description,
    path: '/',
    jsonLd: [
      organizationJsonLd(),
      { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url },
    ],
  })
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <FeaturedWork />
      <Why />
      <Process />
      <Founders />
      <Testimonials />
      <FinalCTA />
    </>
  )
}
