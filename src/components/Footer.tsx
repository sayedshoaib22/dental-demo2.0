import { ExternalLink } from 'lucide-react';
import { CLINIC_INFO, LEAD_DENTIST } from '../data/clinic';
import { Link } from '../utils/router';
import { BrandMark } from './Header';

const FOOTER_TREATMENTS = [
  { name: 'General Dentistry', slug: 'general-dentistry' },
  { name: 'Root Canal Treatment', slug: 'root-canal-treatment' },
  { name: 'Cosmetic Dentistry', slug: 'cosmetic-dentistry' },
  { name: 'Teeth Whitening', slug: 'teeth-whitening' },
  { name: 'Dental Implants', slug: 'dental-implants' },
  { name: 'Clear Aligners', slug: 'clear-aligners' },
  { name: 'Veneers', slug: 'veneers' },
  { name: 'Teeth Cleaning', slug: 'teeth-cleaning' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#163C3B] text-[#FAF9F6]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="The Maison Dental — Home">
              <BrandMark light />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/80 max-w-sm">
              Multi-speciality dental clinic in Bandra West, Mumbai led by {LEAD_DENTIST.name}{' '}
              ({LEAD_DENTIST.qualification}), providing patient-focused general, restorative,
              orthodontic, and cosmetic care.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/80">
              <a
                href={CLINIC_INFO.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white underline-offset-4 hover:underline"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={CLINIC_INFO.links.practo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white underline-offset-4 hover:underline"
              >
                <span>Practo</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={CLINIC_INFO.links.justdial}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white underline-offset-4 hover:underline"
              >
                <span>Justdial</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.1em] text-white/65">
              Practice
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Our Dentist', to: '/dentist' },
                { label: 'All Treatments', to: '/treatments' },
                { label: 'Clinic Gallery', to: '/gallery' },
                { label: 'Patient Reviews', to: '/reviews' },
                { label: 'Contact Us', to: '/contact' },
                { label: 'Book Appointment', to: '/book-appointment' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-white transition-colors underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.1em] text-white/65">
              Dental Treatments
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              {FOOTER_TREATMENTS.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/treatments/${item.slug}`}
                    className="hover:text-white transition-colors underline-offset-4 hover:underline"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.1em] text-white/65">
              Bandra West Clinic
            </h3>
            <address className="not-italic mt-4 text-sm leading-relaxed text-white/85">
              {CLINIC_INFO.address.line1}
              <br />
              {CLINIC_INFO.address.line2}
            </address>
            <p className="text-xs text-white/65 mt-1.5">{CLINIC_INFO.address.landmark}</p>

            <div className="mt-4 space-y-1.5 text-sm">
              <a
                href={CLINIC_INFO.phoneHref}
                className="block font-semibold text-white hover:underline tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
              <p className="text-white/80 tabular-nums">
                {CLINIC_INFO.hours.days}: {CLINIC_INFO.hours.time}
              </p>
              <p className="text-xs text-white/65">{CLINIC_INFO.hours.sunday}</p>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Legal Strip */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/70">
          <p>
            &copy; {year} {CLINIC_INFO.name}. All rights reserved. Bandra West, Mumbai.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Clinic Directions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
