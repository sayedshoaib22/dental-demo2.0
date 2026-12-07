import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { TreatmentCard } from '../components/TreatmentCard';
import { TREATMENTS, TREATMENT_CATEGORIES, type TreatmentCategory } from '../data/treatments';
import { Link } from '../utils/router';
import { usePageMeta } from '../utils/seo';

interface TreatmentsPageProps {
  onSelectTreatment: (name: string) => void;
}

export function Treatments({ onSelectTreatment }: TreatmentsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | TreatmentCategory>('All');

  usePageMeta({
    title: 'Dental Treatments in Bandra West | The Maison Dental, Mumbai',
    description:
      'Explore general dentistry, root canal treatment, cosmetic dentistry, teeth whitening, dental implants, braces, clear aligners, veneers, and more in Bandra West, Mumbai.',
    path: '/treatments',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Treatments', path: '/treatments' },
    ],
  });

  const visible =
    selectedCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === selectedCategory);

  return (
    <>
      <PageHeader
        eyebrow="Dental Services"
        title="Comprehensive treatments tailored to your oral health."
        description="Every treatment plan at The Maison Dental begins with a careful clinical examination by Dr. Ashna Godhwani (BDS). Please confirm suitability and specific procedure availability during your consultation."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Treatments', path: '/treatments' },
        ]}
      />

      <section className="py-14 lg:py-20 bg-[#FAF9F6]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-9">
            <div
              role="tablist"
              aria-label="Filter treatments by clinical category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDF2F1] rounded-lg"
            >
              {(['All', ...TREATMENT_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-white text-[#163C3B] shadow-xs'
                      : 'text-[#4E5B59] hover:text-[#161D1C]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <p className="text-xs text-[#4E5B59] tabular-nums">
              Showing {visible.length} of {TREATMENTS.length} treatments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((treatment) => (
              <TreatmentCard
                key={treatment.slug}
                treatment={treatment}
                onBookTreatment={onSelectTreatment}
              />
            ))}
          </div>

          <div className="mt-14 bg-[#163C3B] text-white rounded-xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl font-medium">
                Unsure which treatment best addresses your concern?
              </h2>
              <p className="text-sm sm:text-base text-white/80 mt-2 leading-relaxed">
                Book an initial consultation in Bandra West. We will examine your teeth and
                gums, explain your options clearly, and never rush your decision.
              </p>
            </div>
            <Link
              to="/book-appointment"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#FAF9F6] text-[#163C3B] text-sm font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
