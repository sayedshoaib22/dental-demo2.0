import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AppointmentForm } from '../components/AppointmentForm';
import { ClinicImage } from '../components/ClinicImage';
import { FAQ } from '../components/FAQ';
import { PageHeader } from '../components/PageHeader';
import { TreatmentCard } from '../components/TreatmentCard';
import { TREATMENTS, getTreatmentBySlug } from '../data/treatments';
import { Link } from '../utils/router';
import { usePageMeta } from '../utils/seo';

interface TreatmentDetailsProps {
  slug: string;
  onSelectTreatment: (name: string) => void;
}

export function TreatmentDetails({ slug, onSelectTreatment }: TreatmentDetailsProps) {
  const treatment = getTreatmentBySlug(slug) ?? TREATMENTS[0];
  const related = treatment.relatedSlugs
    .map((relSlug) => getTreatmentBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  usePageMeta({
    title: `${treatment.name} in Bandra West, Mumbai | The Maison Dental`,
    description: `${treatment.summary} Consult Dr. Ashna Godhwani (BDS) at The Maison Dental, Bandra West, Mumbai.`,
    path: `/treatments/${treatment.slug}`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Treatments', path: '/treatments' },
      { name: treatment.name, path: `/treatments/${treatment.slug}` },
    ],
    faqs: treatment.faqs,
  });

  return (
    <>
      <PageHeader
        eyebrow={`${treatment.category} · Bandra West, Mumbai`}
        title={treatment.name}
        description={treatment.summary}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Treatments', path: '/treatments' },
          { name: treatment.name, path: `/treatments/${treatment.slug}` },
        ]}
      />

      {/* Treatment Overview */}
      <section className="py-14 lg:py-20 bg-white border-b border-[#E3E5DF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E3E5DF] bg-[#EDF2F1] mb-8">
                <ClinicImage
                  src={treatment.image}
                  alt={treatment.imageAlt}
                  priority
                  fallbackLabel={treatment.name}
                />
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#161D1C]">
                Overview & Clinical Approach
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#4E5B59]">
                {treatment.intro}
              </p>

              {/* Benefits & Suitability */}
              <div className="mt-10 pt-8 border-t border-[#E3E5DF]">
                <h2 className="font-display text-2xl font-medium text-[#161D1C]">
                  Key Benefits & Clinical Suitability
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4E5B59]">
                  {treatment.suitability}
                </p>

                <ul className="mt-5 space-y-3">
                  {treatment.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-[#161D1C]"
                    >
                      <Check
                        className="w-4 h-4 text-[#163C3B] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Procedure Overview */}
              <div className="mt-10 pt-8 border-t border-[#E3E5DF]">
                <h2 className="font-display text-2xl font-medium text-[#161D1C]">
                  What to Expect: Procedure Overview
                </h2>
                <div className="mt-5 divide-y divide-[#E3E5DF] border-t border-b border-[#E3E5DF]">
                  {treatment.procedureSteps.map((step) => (
                    <div
                      key={step.step}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                    >
                      <span className="sm:col-span-2 text-xs font-semibold text-[#2B5956] tabular-nums">
                        Step {step.step}
                      </span>
                      <div className="sm:col-span-10">
                        <h3 className="font-display text-lg font-medium text-[#161D1C]">
                          {step.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#4E5B59] mt-1">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-[#4E5B59] leading-relaxed">
                  Clinical note: Individual treatment steps, timelines, and outcomes vary
                  based on oral health findings and are confirmed in person by Dr. Ashna
                  Godhwani (BDS).
                </p>
              </div>

              {/* Treatment FAQs */}
              <div className="mt-10 pt-8 border-t border-[#E3E5DF]">
                <h2 className="font-display text-2xl font-medium text-[#161D1C] mb-5">
                  Common Questions About {treatment.name}
                </h2>
                <FAQ items={treatment.faqs} />
              </div>
            </div>

            {/* Sticky Sidebar Appointment Form */}
            <aside className="lg:col-span-5 lg:sticky lg:top-[96px]">
              <AppointmentForm initialTreatment={treatment.name} />
              <div className="mt-5 flex items-center justify-between text-sm">
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-1.5 font-medium text-[#163C3B] hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>All treatments</span>
                </Link>
                <Link
                  to="/dentist"
                  className="inline-flex items-center gap-1.5 font-medium text-[#4E5B59] hover:text-[#163C3B]"
                >
                  <span>Meet Dr. Ashna</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Treatments */}
      {related.length > 0 && (
        <section className="py-14 lg:py-20 bg-[#FAF9F6]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#161D1C]">
                Related Treatments
              </h2>
              <Link
                to="/treatments"
                className="text-sm font-semibold text-[#163C3B] hover:underline whitespace-nowrap"
              >
                View all &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <TreatmentCard
                  key={item.slug}
                  treatment={item}
                  onBookTreatment={onSelectTreatment}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
