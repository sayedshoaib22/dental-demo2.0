import { ArrowRight } from 'lucide-react';
import { ClinicImage } from '../components/ClinicImage';
import { ContactSection } from '../components/ContactSection';
import { PageHeader } from '../components/PageHeader';
import { CLINIC_INFO, CLINIC_MEDIA, LEAD_DENTIST, WHY_CHOOSE_PILLARS } from '../data/clinic';
import { Link } from '../utils/router';
import { usePageMeta } from '../utils/seo';

export function About() {
  usePageMeta({
    title: 'About Us | The Maison Dental – Bandra West, Mumbai',
    description:
      'Learn about The Maison Dental, a multi-speciality dental clinic in Bandra West, Mumbai led by Dr. Ashna Godhwani (BDS), focused on patient-centred general and cosmetic dentistry.',
    path: '/about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
  });

  return (
    <>
      <PageHeader
        eyebrow="About The Maison Dental"
        title="Patient-centred dental care on National College Lane, Bandra West."
        description="A calm, multi-speciality dental clinic built around transparent communication, thoughtful diagnosis, and comfortable general and cosmetic care."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      <section className="py-16 lg:py-24 bg-white border-b border-[#E3E5DF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <h2 className="font-display text-[clamp(1.85rem,2.8vw,2.5rem)] font-medium text-[#161D1C] leading-[1.15]">
                Dentistry paced around your comfort and clarity.
              </h2>
              <div className="mt-5 space-y-4 text-[15.5px] leading-[1.7] text-[#4E5B59]">
                <p>
                  The Maison Dental was established to offer residents and families in Bandra
                  West a composed, trustworthy clinical setting for both everyday dental
                  maintenance and aesthetic smile care.
                </p>
                <p>
                  Led by {LEAD_DENTIST.name} ({LEAD_DENTIST.qualification}), our practice
                  places genuine emphasis on conversation before clinical work—explaining
                  what we observe, why a treatment may help, and what alternatives exist so
                  you remain comfortably in control of every decision.
                </p>
                <p>
                  Located at {CLINIC_INFO.address.full} ({CLINIC_INFO.address.landmark}), the
                  clinic welcomes patients Monday to Saturday from {CLINIC_INFO.hours.time}.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/dentist"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#163C3B] text-white text-sm font-medium hover:bg-[#0F2B2A] transition-colors"
                >
                  <span>Meet Dr. Ashna Godhwani</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#163C3B]/25 text-[#163C3B] text-sm font-medium hover:bg-[#EDF2F1] transition-colors"
                >
                  Explore Treatments
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full min-h-[320px] rounded-xl overflow-hidden border border-[#E3E5DF] bg-[#EDF2F1]">
                <ClinicImage
                  src={CLINIC_MEDIA.heroReception}
                  alt="Warm architectural dental clinic reception atmosphere"
                  aspectClass="h-full"
                  className="lg:h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#FAF9F6] border-b border-[#E3E5DF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2B5956]">
              Our Clinical Ethos
            </p>
            <h2 className="font-display text-[clamp(1.85rem,2.8vw,2.5rem)] font-medium text-[#161D1C] leading-[1.15] mt-2">
              Five principles that guide every patient visit.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-white border border-[#E3E5DF] rounded-xl p-7"
              >
                <p className="text-xs font-semibold text-[#2B5956] tabular-nums">
                  {pillar.number}.
                </p>
                <h3 className="font-display text-xl font-medium text-[#161D1C] mt-2">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4E5B59] mt-2.5">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
