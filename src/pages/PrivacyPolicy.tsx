import { ContactLine, LegalPage } from '@/components/legal/LegalPage'
import { useSeo } from '@/lib/seo'

/*
 * IMPORTANT: this is a plain-language starting draft describing how the site actually behaves today
 * (no analytics, no advertising cookies, one inquiry form). It must be reviewed by a qualified lawyer
 * and updated if you add analytics, a CRM, an email provider or any other processor.
 */
export default function PrivacyPolicy() {
  useSeo({
    title: 'Privacy policy',
    description: 'How Webnext collects, uses and protects the information you share through this website.',
    path: '/privacy-policy',
  })

  return (
    <LegalPage
      title="Privacy policy"
      lead="This page explains what information we collect through this website, why we collect it and what choices you have."
      sections={[
        {
          heading: 'Information we collect',
          body: (
            <>
              <p>We collect only what you choose to send us through the inquiry form:</p>
              <ul>
                <li>Your full name and business email address</li>
                <li>Your company name, if you provide it</li>
                <li>Your country, the service you are interested in, your estimated budget and timeline</li>
                <li>The project description you write</li>
              </ul>
              <p>
                We also receive technical information that is standard for any website request, such as your IP address and browser
                type, in server logs kept by our hosting provider.
              </p>
            </>
          ),
        },
        {
          heading: 'How we use it',
          body: (
            <>
              <p>We use your inquiry to reply to you, assess whether we can help and prepare a proposal. We do not sell your information and we do not use it for unrelated marketing without your agreement.</p>
            </>
          ),
        },
        {
          heading: 'Cookies and tracking',
          body: <p>This website does not use advertising or analytics cookies. If that changes, we will update this policy and ask for consent where the law requires it.</p>,
        },
        {
          heading: 'Who can see your information',
          body: (
            <p>
              Your inquiry is visible to the Webnext team. We may use service providers, such as hosting and email delivery, to
              operate this site and receive your messages. They may process your information only to provide those services.
            </p>
          ),
        },
        {
          heading: 'How long we keep it',
          body: <p>We keep inquiry details for as long as needed to respond to you and to keep a reasonable record of business correspondence. You can ask us to delete your inquiry at any time.</p>,
        },
        {
          heading: 'Your choices',
          body: (
            <>
              <p>You may ask to see, correct or delete the personal information we hold about you, or withdraw your consent to us contacting you.</p>
              <ContactLine />
            </>
          ),
        },
        {
          heading: 'Security',
          body: <p>We use reasonable technical and organisational measures to protect the information you send us. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.</p>,
        },
        {
          heading: 'Changes to this policy',
          body: <p>We may update this policy from time to time. The date at the top of the page shows when it was last changed.</p>,
        },
      ]}
    />
  )
}
