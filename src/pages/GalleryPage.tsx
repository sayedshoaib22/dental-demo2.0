import { ExternalLink } from 'lucide-react';
import { Gallery } from '../components/Gallery';
import { PageHeader } from '../components/PageHeader';
import { CLINIC_INFO } from '../data/clinic';
import { Link } from '../utils/router';
import { usePageMeta } from '../utils/seo';

export function GalleryPage() {
  usePageMeta({
    title: 'Clinic Gallery | The Maison Dental – Bandra West, Mumbai',
    description:
      'Explore the calm, modern clinical environment and treatment spaces inspired by The Maison Dental in Bandra West, Mumbai.',
    path: '/gallery',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Clinic Gallery', path: '/gallery' },
    ],
  });

  return (
    <>
      <PageHeader
        eyebrow="Clinic Gallery"
        title="A serene, hygienic dental space designed for patient ease."
        description="Browse illustrative architectural views of our reception, treatment suite, waiting lounge, and clinical focus areas. You can also view public clinic photographs directly on our Google Maps and Practo listings."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Clinic Gallery', path: '/gallery' },
        ]}
      />

      <section className="py-14 lg:py-20 bg-[#FAF9F6]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <Gallery showFilters />

          <div className="mt-12 bg-white border border-[#E3E5DF] rounded-xl p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-medium text-[#161D1C]">
                View Official Clinic Photos on Google Maps & Practo
              </h2>
              <p className="text-sm text-[#4E5B59] mt-2 leading-relaxed">
                The images above are curated illustrative photographs representing our
                aesthetic direction. To inspect real clinic photos uploaded to third-party
                directories, open our public listings directly.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={CLINIC_INFO.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#163C3B] text-white text-sm font-medium hover:bg-[#0F2B2A] transition-colors whitespace-nowrap"
              >
                <span>Google Maps Photos</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/book-appointment"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-[#163C3B]/25 text-[#163C3B] text-sm font-medium hover:bg-[#EDF2F1] transition-colors whitespace-nowrap"
              >
                Book Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
