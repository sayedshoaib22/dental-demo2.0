import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ClinicFaq } from '../data/clinic';

interface FAQProps {
  items: { question: string; answer: string; category?: ClinicFaq['category'] }[];
  showCategories?: boolean;
}

export function FAQ({ items, showCategories = false }: FAQProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = showCategories
    ? ['All', ...Array.from(new Set(items.map((i) => i.category).filter(Boolean) as string[]))]
    : [];

  const filtered =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {showCategories && categories.length > 1 && (
        <div
          role="tablist"
          aria-label="Filter FAQs by topic"
          className="mb-7 inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDF2F1] rounded-lg"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => {
                setSelectedCategory(cat);
                setOpenIndex(0);
              }}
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
      )}

      <div className="divide-y divide-[#E3E5DF] border-t border-b border-[#E3E5DF] bg-white rounded-xl overflow-hidden border-x">
        {filtered.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#FAF9F6] transition-colors cursor-pointer"
              >
                <span className="font-display text-base sm:text-lg font-medium text-[#161D1C] leading-snug">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#163C3B] shrink-0 transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="px-6 pb-5 text-sm sm:text-[15px] leading-[1.7] text-[#4E5B59]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
