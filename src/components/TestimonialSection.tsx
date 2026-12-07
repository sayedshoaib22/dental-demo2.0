import { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { VERIFIED_REVIEW_PLATFORMS } from '../data/clinic';
import { Link } from '../utils/router';

interface TestimonialSectionProps {
  showAllLink?: boolean;
}

export function TestimonialSection({ showAllLink = true }: TestimonialSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = VERIFIED_REVIEW_PLATFORMS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? VERIFIED_REVIEW_PLATFORMS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === VERIFIED_REVIEW_PLATFORMS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="py-16 lg:py-24 bg-[#EDF2F1] border-b border-[#D6E0DD]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#D6E0DD]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2B5956]">
              Patient Feedback & Public Listings
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.65rem)] font-medium text-[#161D1C] leading-[1.15] mt-2">
              Verified reviews published on independent platforms.
            </h2>
            <p className="text-sm sm:text-base text-[#4E5B59] mt-3 leading-relaxed">
              We do not publish unverified or anonymised quotes on our website. Explore
              authentic, up-to-date patient reviews directly on Practo, Google Maps, and
              Justdial.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review platform"
              className="w-11 h-11 rounded-lg border border-[#163C3B]/25 bg-white text-[#163C3B] flex items-center justify-center hover:bg-[#163C3B] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review platform"
              className="w-11 h-11 rounded-lg border border-[#163C3B]/25 bg-white text-[#163C3B] flex items-center justify-center hover:bg-[#163C3B] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Platform Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Review platforms"
          className="mt-8 inline-flex flex-wrap items-center gap-1 p-1 bg-white/80 border border-[#D6E0DD] rounded-lg"
        >
          {VERIFIED_REVIEW_PLATFORMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                idx === activeIndex
                  ? 'bg-[#163C3B] text-white'
                  : 'text-[#4E5B59] hover:text-[#161D1C]'
              }`}
            >
              {item.platform}
            </button>
          ))}
        </div>

        {/* Active Platform Editorial Card */}
        <div className="mt-6 bg-white border border-[#D6E0DD] rounded-xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#4E5B59]">
              Public Listing Summary · {active.platform}
            </p>
            <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium text-[#161D1C] mt-2 leading-snug">
              {active.themeTitle}
            </h3>
            <p className="text-[15.5px] leading-[1.7] text-[#4E5B59] mt-4">
              {active.summary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#163C3B] text-white text-sm font-medium hover:bg-[#0F2B2A] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Read Reviews on {active.platform}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              {showAllLink && (
                <Link
                  to="/reviews"
                  className="text-sm font-medium text-[#163C3B] hover:underline whitespace-nowrap shrink-0"
                >
                  View all review platforms &rarr;
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#E3E5DF] lg:pl-8">
            <p className="text-xs font-semibold text-[#163C3B]">
              Recurring Patient Feedback Themes
            </p>
            <ul className="mt-4 divide-y divide-[#E3E5DF] text-sm text-[#4E5B59]">
              {active.highlights.map((point) => (
                <li key={point} className="py-3 first:pt-0 last:pb-0">
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-[#4E5B59] leading-relaxed">
              Ratings and individual reviews are hosted and moderated independently on{' '}
              {active.platform}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
