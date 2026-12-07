import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { CLINIC_GALLERY, type GalleryItem } from '../data/clinic';
import { ClinicImage } from './ClinicImage';

const AREAS: ('All' | GalleryItem['area'])[] = [
  'All',
  'Reception',
  'Treatment Suite',
  'Waiting Lounge',
  'Clinical Care',
];

interface GalleryProps {
  showFilters?: boolean;
  limit?: number;
}

export function Gallery({ showFilters = true, limit }: GalleryProps) {
  const [selectedArea, setSelectedArea] = useState<'All' | GalleryItem['area']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = CLINIC_GALLERY.filter(
    (item) => selectedArea === 'All' || item.area === selectedArea
  );
  const visibleItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter gallery by area"
          className="mb-8 inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDF2F1] rounded-lg"
        >
          {AREAS.map((area) => (
            <button
              key={area}
              type="button"
              role="tab"
              aria-selected={selectedArea === area}
              onClick={() => {
                setSelectedArea(area);
                setLightboxIndex(null);
              }}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedArea === area
                  ? 'bg-white text-[#163C3B] shadow-xs'
                  : 'text-[#4E5B59] hover:text-[#161D1C]'
              }`}
            >
              {area}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map((item, idx) => (
          <figure
            key={item.id}
            className={`group bg-white border border-[#E3E5DF] rounded-xl overflow-hidden flex flex-col ${
              idx === 0 && !limit ? 'md:col-span-2' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="relative block w-full aspect-[4/3] overflow-hidden bg-[#EDF2F1] text-left cursor-pointer"
              aria-label={`Open ${item.title} in full view`}
            >
              <ClinicImage
                src={item.image}
                alt={item.alt}
                className="transition-transform duration-300 group-hover:scale-[1.03]"
                fallbackLabel={item.title}
              />
              <span className="absolute right-3 bottom-3 w-9 h-9 rounded-lg bg-[#161D1C]/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>

            <figcaption className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#4E5B59]">
                  {item.area} <span aria-hidden="true">·</span> {item.illustrativeNote}
                </p>
                <h3 className="font-display text-lg font-medium text-[#161D1C] mt-1">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4E5B59] mt-1.5 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#161D1C]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FAF9F6] rounded-xl overflow-hidden border border-[#E3E5DF]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E3E5DF] bg-white">
              <p className="text-xs sm:text-sm font-medium text-[#4E5B59] tabular-nums">
                {lightboxIndex + 1} / {visibleItems.length} · {activeItem.area}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="w-9 h-9 rounded-lg border border-[#E3E5DF] text-[#161D1C] flex items-center justify-center hover:bg-[#EDF2F1] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[4/3] max-h-[65vh] w-full bg-[#161D1C]">
              <ClinicImage
                src={activeItem.image}
                alt={activeItem.alt}
                className="object-contain bg-[#161D1C]"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-white/90 text-[#161D1C] flex items-center justify-center hover:bg-white cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-white/90 text-[#161D1C] flex items-center justify-center hover:bg-white cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-white">
              <h3 className="font-display text-xl font-medium text-[#161D1C]">
                {activeItem.title}
              </h3>
              <p className="text-sm text-[#4E5B59] mt-1.5">{activeItem.caption}</p>
              <p className="text-xs text-[#4E5B59] mt-2">{activeItem.illustrativeNote}.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
