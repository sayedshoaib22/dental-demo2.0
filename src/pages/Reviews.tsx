import { ExternalLink } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { TestimonialSection } from '../components/TestimonialSection';
import { CLINIC_INFO, VERIFIED_REVIEW_PLATFORMS } from '../data/clinic';
import { Link } from '../utils/router';
import { usePageMeta } from '../utils/seo';

export function Reviews() {
  usePageMeta({
    title: 'Patient Reviews | The Maison Dental – Bandra West, Mumbai',
    description:
      'Read verified patient reviews for The Maison Dental and Dr. Ashna Godhwani (BDS) in Bandra West, Mumbai on Google Maps, Practo, and Justdial.',
    path: '/reviews',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Patient Reviews', path: '/reviews' },
    ],
  });

  return (
    <>
      <PageHeader
        eyebrow="Patient Experiences"
        title="Authentic feedback hosted on independent review platforms."
        description="To preserve full transparency and patient privacy, we link directly to verified reviews published on Google Maps, Practo, and Justdial rather than displaying unverified website testimonials."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Patient Reviews', path: '/reviews' },
        ]}
      />

      <TestimonialSection showAllLink={false} />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#161D1C]">
              Direct Links to Our Public Clinic Listings
            </h2>
            <p className="text-sm sm:text-base text-[#4E5B59] mt-2 leading-relaxed">
              Visit any of the verified platforms below to read patient reviews or share
              feedback after your visit to The Maison Dental in Bandra West.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_REVIEW_PLATFORMS.map((platform) => (
              <div
                key={platform.id}
                className="bg-[#FAF9F6] border border-[#E3E5DF] rounded-xl p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-[#2B5956]">{platform.platform}</p>
                  <h3 className="font-display text-xl font-medium text-[#161D1C] mt-2">
                    {platform.themeTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4E5B59] mt-3">
                    {platform.summary}
                  </p>
                </div>

                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#163C3B] hover:underline"
                >
                  <span>Open {platform.platform} Listing</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#E3E5DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#4E5B59]">
              Have you recently visited {CLINIC_INFO.name}? Your candid review on Google Maps
              or Practo helps Bandra West neighbours make informed choices.
            </p>
            <Link
              to="/book-appointment"
              className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#163C3B] text-white text-sm font-medium hover:bg-[#0F2B2A] transition-colors whitespace-nowrap shrink-0"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
