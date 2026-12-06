/**
 * Testimonials.
 *
 * Add an entry ONLY with the client's written approval to publish the quote
 * and their name. While this array is empty the whole section is hidden.
 */
export interface Testimonial {
  quote: string
  name: string
  role: string
  company: string
  /** ISO date the client approved publication. Required as a reminder to keep proof of consent. */
  approvedOn: string
}

export const testimonials: Testimonial[] = []
