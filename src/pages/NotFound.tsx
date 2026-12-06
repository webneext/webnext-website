import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { useSeo } from '@/lib/seo'

export default function NotFound() {
  useSeo({ title: 'Page not found', description: 'This page does not exist.', path: '/404', noindex: true })
  return (
    <section className="pb-32 pt-40 sm:pt-52">
      <Container>
        <h1 className="display-1 max-w-[14ch] text-balance">That page does not exist.</h1>
        <p className="lead mt-8">The link may be out of date or mistyped. Head back to the homepage, or tell us what you were looking for.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink to="/contact" size="lg" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
