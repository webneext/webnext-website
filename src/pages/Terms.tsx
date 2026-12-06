import { ContactLine, LegalPage } from '@/components/legal/LegalPage'
import { useSeo } from '@/lib/seo'

/*
 * IMPORTANT: starting draft for website use only. Have it reviewed by a qualified lawyer, and confirm
 * the governing law and jurisdiction, before relying on it. Client project contracts are separate documents.
 */
export default function Terms() {
  useSeo({
    title: 'Terms',
    description: 'The terms that apply when you use the Webnext website.',
    path: '/terms',
  })

  return (
    <LegalPage
      title="Terms"
      lead="These terms apply to your use of this website. Work we carry out for clients is covered by a separate written agreement."
      sections={[
        {
          heading: 'Using this website',
          body: <p>You may browse this website and send us inquiries for lawful purposes. Please do not misuse the site, attempt to disrupt it or submit false, harmful or automated content.</p>,
        },
        {
          heading: 'Information on this website',
          body: <p>We aim to keep the content accurate and current, but it is provided for general information. Descriptions of services are not offers or guarantees, and any engagement begins only when we both sign a written agreement.</p>,
        },
        {
          heading: 'Inquiries and proposals',
          body: <p>Sending an inquiry does not create a contract or oblige either side to work together. Estimates and proposals we provide are valid for the period they state.</p>,
        },
        {
          heading: 'Intellectual property',
          body: <p>The Webnext name, logo, design and original content on this site belong to Webnext unless stated otherwise. Please do not copy or reuse them without our written permission. Ownership of work delivered to clients is set out in each client agreement.</p>,
        },
        {
          heading: 'Third-party links',
          body: <p>This website may link to other websites. We do not control them and are not responsible for their content or practices.</p>,
        },
        {
          heading: 'Limitation of liability',
          body: <p>To the extent permitted by law, Webnext is not liable for losses arising from your use of, or inability to use, this website or from reliance on its content.</p>,
        },
        {
          heading: 'Governing law',
          body: <p>These terms are governed by the laws of India. Courts in India have jurisdiction over any dispute that arises from them.</p>,
        },
        {
          heading: 'Contact',
          body: <ContactLine />,
        },
      ]}
    />
  )
}
