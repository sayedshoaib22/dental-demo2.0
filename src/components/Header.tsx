import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { TREATMENTS, TREATMENT_CATEGORIES } from '../data/treatments';
import { Link, useRouter } from '../utils/router';

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="30"
        height="30"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="48"
          height="48"
          rx="9"
          fill={light ? '#FAF9F6' : '#163C3B'}
        />
        <path
          d="M13 33V16.5C13 15.67 13.67 15 14.5 15H16.2L24 27.2L31.8 15H33.5C34.33 15 35 15.67 35 16.5V33"
          stroke={light ? '#163C3B' : '#FAF9F6'}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 33H29"
          stroke="#A88B59"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-[1.18rem] font-semibold tracking-[-0.015em] ${
          light ? 'text-[#FAF9F6]' : 'text-[#163C3B]'
        }`}
      >
        The Maison Dental
      </span>
    </span>
  );
}

export function Header() {
  const { path } = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [path]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isActive = (target: string) =>
    target === '/' ? path === '/' : path === target || path.startsWith(`${target}/`);

  const navLinkClass = (target: string) =>
    `relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
      isActive(target)
        ? 'text-[#163C3B] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#163C3B]'
        : 'text-[#4E5B59] hover:text-[#163C3B]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E3E5DF]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link to="/" aria-label="The Maison Dental — Home" className="shrink-0">
          <BrandMark />
        </Link>

        {/* Zone 2: Clean Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          <Link to="/" className={navLinkClass('/')}>
            Home
          </Link>
          <Link to="/about" className={navLinkClass('/about')}>
            About Us
          </Link>

          {/* Treatments Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isActive('/treatments')
                  ? 'text-[#163C3B]'
                  : 'text-[#4E5B59] hover:text-[#163C3B]'
              }`}
            >
              <span>Treatments</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[700px] z-50">
                <div className="bg-white border border-[#D6E0DD] rounded-xl shadow-[0_18px_40px_-14px_rgba(22,60,59,0.16)] p-6">
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E3E5DF]">
                    <div>
                      <p className="font-display text-base font-medium text-[#161D1C]">
                        Dental Treatments & Clinical Care
                      </p>
                      <p className="text-xs text-[#4E5B59] mt-0.5">
                        Personalised plans confirmed following clinical examination
                      </p>
                    </div>
                    <Link
                      to="/treatments"
                      className="text-xs font-semibold text-[#163C3B] hover:underline whitespace-nowrap shrink-0"
                    >
                      View all 16 treatments &rarr;
                    </Link>
                  </div>

                  <div className="grid grid-cols-3 gap-6">
                    {TREATMENT_CATEGORIES.slice(0, 3).map((category) => (
                      <div key={category}>
                        <p className="text-xs font-semibold text-[#163C3B] mb-2.5">
                          {category}
                        </p>
                        <ul className="space-y-1.5">
                          {TREATMENTS.filter((t) => t.category === category).map((item) => (
                            <li key={item.slug}>
                              <Link
                                to={`/treatments/${item.slug}`}
                                className="block text-sm text-[#4E5B59] hover:text-[#163C3B] transition-colors py-0.5"
                              >
                                {item.shortTitle}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-6 mt-5 pt-4 border-t border-[#E3E5DF]">
                    {TREATMENT_CATEGORIES.slice(3).map((category) => (
                      <div key={category} className="flex items-baseline gap-4 flex-wrap">
                        <p className="text-xs font-semibold text-[#163C3B] shrink-0">
                          {category}:
                        </p>
                        <div className="flex items-center gap-3 flex-wrap">
                          {TREATMENTS.filter((t) => t.category === category).map((item) => (
                            <Link
                              key={item.slug}
                              to={`/treatments/${item.slug}`}
                              className="text-sm text-[#4E5B59] hover:text-[#163C3B] transition-colors"
                            >
                              {item.shortTitle}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link to="/dentist" className={navLinkClass('/dentist')}>
            Our Dentist
          </Link>
          <Link to="/reviews" className={navLinkClass('/reviews')}>
            Patient Reviews
          </Link>
          <Link to="/contact" className={navLinkClass('/contact')}>
            Contact
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/book-appointment"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#163C3B] text-white text-sm font-medium hover:bg-[#0F2B2A] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Book Appointment
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E3E5DF] text-[#161D1C] hover:bg-[#EDF2F1] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E3E5DF] max-h-[calc(100vh-72px)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="px-5 py-5 space-y-1">
            {[
              { label: 'Home', to: '/' },
              { label: 'About Us', to: '/about' },
              { label: 'Our Dentist', to: '/dentist' },
              { label: 'Clinic Gallery', to: '/gallery' },
              { label: 'Patient Reviews', to: '/reviews' },
              { label: 'Contact', to: '/contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive(item.to)
                    ? 'bg-[#EDF2F1] text-[#163C3B]'
                    : 'text-[#161D1C] hover:bg-[#FAF9F6]'
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="border-t border-[#E3E5DF] pt-2 mt-2">
              <button
                type="button"
                aria-expanded={mobileTreatmentsOpen}
                onClick={() => setMobileTreatmentsOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-base font-medium text-[#161D1C] hover:bg-[#FAF9F6] cursor-pointer"
              >
                <span>Treatments</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#4E5B59] transition-transform duration-150 ${
                    mobileTreatmentsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {mobileTreatmentsOpen && (
                <div className="pl-3 pr-2 pb-2 space-y-1">
                  <Link
                    to="/treatments"
                    className="block px-3 py-2 text-sm font-semibold text-[#163C3B]"
                  >
                    All Treatments Overview
                  </Link>
                  {TREATMENTS.map((treatment) => (
                    <Link
                      key={treatment.slug}
                      to={`/treatments/${treatment.slug}`}
                      className="block px-3 py-2 text-sm text-[#4E5B59] hover:text-[#163C3B]"
                    >
                      {treatment.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 mt-3 border-t border-[#E3E5DF] space-y-2.5">
              <Link
                to="/book-appointment"
                className="flex items-center justify-center w-full py-3 px-4 rounded-lg bg-[#163C3B] text-white text-sm font-medium hover:bg-[#0F2B2A] transition-colors"
              >
                Book Appointment
              </Link>
              <a
                href={CLINIC_INFO.phoneHref}
                className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg border border-[#D6E0DD] text-[#163C3B] text-sm font-medium hover:bg-[#EDF2F1] transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">Call {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
