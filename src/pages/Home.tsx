import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AppointmentForm } from '../components/AppointmentForm';
import { ClinicImage } from '../components/ClinicImage';
import { ContactSection } from '../components/ContactSection';
import { DoctorProfile } from '../components/DoctorProfile';
import { FAQ } from '../components/FAQ';
import { Gallery } from '../components/Gallery';
import { Hero } from '../components/Hero';
import { TestimonialSection } from '../components/TestimonialSection';
import { TreatmentCard } from '../components/TreatmentCard';
import { CLINIC_FAQS, CLINIC_MEDIA, WHY_CHOOSE_PILLARS } from '../data/clinic';
import { TREATMENTS, TREATMENT_CATEGORIES, type TreatmentCategory } from '../data/treatments';
import { Link } from '../utils/router';
import { usePageMeta } from '../utils/seo';

interface HomeProps {
  onSelectTreatment: (treatmentName: string) => void;
  selectedTreatment: string;
}

export function Home({ onSelectTreatment, selectedTreatment }: HomeProps) {
  const [activeCategory, setActiveCategory] = useState<'Featured' | TreatmentCategory>('Featured');

  usePageMeta({
    title: 'The Maison Dental – Dental Clinic in Bandra West, Mumbai',
    description:
      'The Maison Dental is a multi-speciality dental clinic in Bandra West, Mumbai led by Dr. Ashna Godhwani (BDS), offering general, cosmetic, implant, and orthodontic care.',
    path: '/',
    faqs: CLINIC_FAQS.map(({ question, answer }) => ({ question, answer })),
  });

  const displayedTreatments =
    activeCategory === 'Featured'
      ? TREATMENTS.filter((t) => t.featured)
      : TREATMENTS.filter((t) => t.category === activeCategory);

  return (
    <>
      <Hero />

      {/* About The Maison Dental */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E3E5DF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex">
              <div className="w-full min-h-[300px] rounded-xl overflow-hidden border border-[#E3E5DF] bg-[#EDF2F1]">
                <ClinicImage
                  src={CLINIC_MEDIA.clinicLounge}
                  alt="Calm hospitality-inspired dental waiting lounge illustrating The Maison Dental ethos"
                  aspectClass="h-full"
                  className="lg:h-full"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#2B5956]">
                About The Maison Dental
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3vw,2.75rem)] font-medium text-[#161D1C] leading-[1.15] mt-2.5">
                Patient-centred dentistry in a composed Bandra West setting.
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.7] text-[#4E5B59]">
                Visiting the dentist should feel transparent, calm, and thoughtfully paced.
                At The Maison Dental on National College Lane, Bandra West, every appointment
                starts with an unhurried conversation about your oral health concerns,
                comfort preferences, and long-term smile goals.
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#4E5B59]">
                From preventive check-ups, scaling, and conservative fillings to root canal
                treatment, dental implants, orthodontics, and aesthetic smile care, we tailor
                every plan clearly after an in-clinic clinical assessment.
              </p>

              <div className="mt-7 pt-6 border-t border-[#E3E5DF] grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                <div>
                  <p className="font-semibold text-[#161D1C]">Personalised Planning</p>
                  <p className="text-[#4E5B59] mt-1 leading-relaxed">
                    Clear diagnostic explanations and transparent options before any procedure begins.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#161D1C]">General & Cosmetic Care</p>
                  <p className="text-[#4E5B59] mt-1 leading-relaxed">
                    Multi-speciality care focused on oral health foundations and natural aesthetics.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#163C3B] hover:underline"
                >
                  <span>Read more about our practice</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Treatments & Dental Services */}
      <section id="treatments" className="py-16 lg:py-24 bg-[#FAF9F6] border-b border-[#E3E5DF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#2B5956]">
                Treatments & Clinical Services
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3vw,2.75rem)] font-medium text-[#161D1C] leading-[1.15] mt-2">
                Comprehensive care tailored to your oral health.
              </h2>
              <p className="text-sm sm:text-base text-[#4E5B59] mt-3 leading-relaxed">
                Explore preventive, restorative, cosmetic, orthodontic, and minor surgical
                treatments. Suitability and availability are confirmed following clinical
                examination.
              </p>
            </div>

            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#163C3B] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View all 16 treatments</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Filter treatments by category"
            className="mt-8 inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDF2F1] rounded-lg"
          >
            {(['Featured', ...TREATMENT_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-white text-[#163C3B] shadow-xs'
                    : 'text-[#4E5B59] hover:text-[#161D1C]'
                }`}
              >
                {cat === 'Featured' ? 'Popular Treatments' : cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedTreatments.map((treatment) => (
              <TreatmentCard
                key={treatment.slug}
                treatment={treatment}
                onBookTreatment={onSelectTreatment}
              />
            ))}
          </div>

          {/* Complete 16-Treatment Quick Directory Bar */}
          <div className="mt-10 bg-white border border-[#E3E5DF] rounded-xl p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E3E5DF]">
              <h3 className="font-display text-lg font-medium text-[#161D1C]">
                Complete Treatment Directory
              </h3>
              <p className="text-xs text-[#4E5B59]">
                Select any treatment to review procedure overview & FAQs
              </p>
            </div>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2.5">
              {TREATMENTS.map((item) => (
                <Link
                  key={item.slug}
                  to={`/treatments/${item.slug}`}
                  className="text-sm text-[#4E5B59] hover:text-[#163C3B] transition-colors py-1"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Dentist */}
      <DoctorProfile compact />

      {/* Why Choose The Maison Dental */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E3E5DF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#2B5956]">
                Why Choose The Maison Dental
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3vw,2.65rem)] font-medium text-[#161D1C] leading-[1.15] mt-2.5">
                Clear communication, thoughtful clinical care, and respect for your comfort.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#4E5B59]">
                Whether you are visiting for a routine six-month check-up or planning
                restorative or aesthetic dental care in Bandra West, our approach centres on
                honest guidance and calm attention to detail.
              </p>
              <div className="mt-7">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#163C3B] text-white text-sm font-medium hover:bg-[#0F2B2A] transition-colors"
                >
                  <span>Schedule a Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E3E5DF] border-t border-b border-[#E3E5DF]">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 text-xs font-semibold text-[#2B5956] tabular-nums">
                    {pillar.number}.
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-medium text-[#161D1C]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4E5B59] mt-1.5">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Gallery Preview */}
      <section className="py-16 lg:py-24 bg-[#FAF9F6] border-b border-[#E3E5DF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#2B5956]">
                Clinic Environment
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-medium text-[#161D1C] leading-[1.15] mt-2">
                A serene space built around patient ease.
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#163C3B] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Open full gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <Gallery showFilters={false} limit={3} />
        </div>
      </section>

      {/* Verified Patient Reviews Platforms */}
      <TestimonialSection />

      {/* Appointment Booking Section */}
      <section id="book-appointment" className="py-16 lg:py-24 bg-white border-b border-[#E3E5DF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#2B5956]">
                Book an Appointment
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3vw,2.65rem)] font-medium text-[#161D1C] leading-[1.15] mt-2">
                Plan your visit to Bandra West at your convenience.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.7] text-[#4E5B59]">
                Select your preferred treatment, date, and time window. Once submitted, you
                can send your appointment summary straight to our reception desk via WhatsApp
                or call us directly for confirmation.
              </p>

              <div className="mt-7 pt-6 border-t border-[#E3E5DF] space-y-3 text-sm text-[#4E5B59]">
                <p>
                  <span className="font-semibold text-[#161D1C]">Hours:</span> Monday –
                  Saturday, 10:00 AM – 8:00 PM
                </p>
                <p>
                  <span className="font-semibold text-[#161D1C]">Location:</span> 101,
                  Kailash Enclave, National College Lane, Bandra West
                </p>
                <p>
                  <span className="font-semibold text-[#161D1C]">Landmark:</span> Opposite
                  Happy in the Head Hair Studio
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AppointmentForm initialTreatment={selectedTreatment} />
            </div>
          </div>
        </div>
      </section>

      {/* Location & Directions */}
      <ContactSection />

      {/* Patient FAQs */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-9">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2B5956]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-medium text-[#161D1C] leading-[1.15] mt-2">
              Helpful answers before your dental visit.
            </h2>
          </div>

          <FAQ items={CLINIC_FAQS} showCategories />
        </div>
      </section>
    </>
  );
}
