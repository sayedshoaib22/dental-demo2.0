import { PageHeader } from '../components/PageHeader';
import { CLINIC_INFO } from '../data/clinic';
import { usePageMeta } from '../utils/seo';

export function PrivacyPolicy() {
  usePageMeta({
    title: 'Privacy Policy | The Maison Dental – Bandra West, Mumbai',
    description:
      'Privacy Policy explaining how The Maison Dental in Bandra West, Mumbai handles appointment enquiry details and patient communication.',
    path: '/privacy-policy',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
  });

  return (
    <>
      <PageHeader
        eyebrow="Legal & Patient Privacy"
        title="Privacy Policy"
        description="How The Maison Dental handles personal contact information shared through website enquiries, telephone calls, and WhatsApp communication."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]}
      />

      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-[820px] mx-auto px-5 sm:px-8 space-y-8 text-[15.5px] leading-[1.75] text-[#4E5B59]">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#161D1C]">
              1. Information You Provide
            </h2>
            <p className="mt-2.5">
              When you prepare an appointment request on this website, you may enter your
              name, phone number, optional email address, preferred appointment date and
              time, selected treatment topic, and any optional notes. This website prepares
              your enquiry locally in your browser so you may share it directly with{' '}
              {CLINIC_INFO.name} via WhatsApp or telephone.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-[#161D1C]">
              2. How Enquiry Information Is Used
            </h2>
            <p className="mt-2.5">
              Contact details shared with our Bandra West clinic desk are used solely to
              respond to your enquiry, coordinate appointment scheduling, and provide
              requested clinic information. We do not sell, rent, or trade patient contact
              details to third-party marketers.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-[#161D1C]">
              3. Clinical & Medical Confidentiality
            </h2>
            <p className="mt-2.5">
              Please avoid sharing sensitive medical records, diagnostic scans, or detailed
              health histories through public messaging channels prior to your consultation.
              Full clinical histories are recorded privately during your in-clinic visit at{' '}
              {CLINIC_INFO.address.full}.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-[#161D1C]">
              4. Third-Party Services & External Links
            </h2>
            <p className="mt-2.5">
              This website embeds Google Maps for clinic directions and links to external
              platforms including WhatsApp, Google Maps, Practo, and Justdial. Interacting
              with those external platforms is governed by their respective privacy policies.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-[#161D1C]">
              5. Medical Disclaimer
            </h2>
            <p className="mt-2.5">
              Treatment descriptions and frequently asked questions on this website are for
              general patient education only and do not constitute individual medical advice,
              diagnosis, or guaranteed treatment outcomes. All clinical plans are determined
              following an in-person dental examination.
            </p>
          </div>

          <div className="pt-6 border-t border-[#E3E5DF]">
            <h2 className="font-display text-2xl font-medium text-[#161D1C]">
              6. Contact for Privacy Questions
            </h2>
            <p className="mt-2.5">
              For questions regarding your appointment enquiry or privacy practices, contact{' '}
              {CLINIC_INFO.name} at{' '}
              <a
                href={CLINIC_INFO.phoneHref}
                className="font-semibold text-[#163C3B] hover:underline tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>{' '}
              or visit us at {CLINIC_INFO.address.full}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
