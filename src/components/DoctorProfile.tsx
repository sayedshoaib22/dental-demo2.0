import { ArrowRight } from 'lucide-react';
import { CLINIC_MEDIA, LEAD_DENTIST } from '../data/clinic';
import { Link } from '../utils/router';
import { ClinicImage } from './ClinicImage';

interface DoctorProfileProps {
  compact?: boolean;
}

export function DoctorProfile({ compact = true }: DoctorProfileProps) {
  return (
    <section className="py-16 lg:py-24 bg-[#FAF9F6] border-b border-[#E3E5DF]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Visual Column: Authentic Practice Suite + Verified Clinician Plate */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[340px] rounded-xl overflow-hidden border border-[#E3E5DF] bg-[#163C3B]">
              <ClinicImage
                src={CLINIC_MEDIA.treatmentSuite}
                alt="Calm clinical consultation suite at The Maison Dental in Bandra West"
                className="opacity-85 lg:h-full"
                aspectClass="h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#163C3B]/95 via-[#163C3B]/45 to-transparent flex flex-col justify-end p-7">
                <div className="w-12 h-12 rounded-lg bg-[#FAF9F6] text-[#163C3B] flex items-center justify-center font-display text-lg font-semibold mb-4">
                  AG
                </div>
                <p className="font-display text-2xl font-medium text-white">
                  {LEAD_DENTIST.name}
                </p>
                <p className="text-sm text-white/85 mt-1">
                  {LEAD_DENTIST.qualification} · {LEAD_DENTIST.role}
                </p>
                <p className="text-[11px] text-white/65 mt-3 pt-3 border-t border-white/15">
                  Official clinician photograph to be supplied directly by The Maison Dental.
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Bio Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2B5956]">
              Meet Our Dentist
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.75rem)] font-medium text-[#161D1C] leading-[1.15] mt-2.5">
              {LEAD_DENTIST.name}, {LEAD_DENTIST.qualification}
            </h2>
            <p className="text-sm font-medium text-[#2B5956] mt-2">
              {LEAD_DENTIST.role}
            </p>

            <div className="mt-5 space-y-4 text-[15.5px] leading-[1.7] text-[#4E5B59]">
              <p>{LEAD_DENTIST.shortBio}</p>
              {!compact &&
                LEAD_DENTIST.extendedBio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
            </div>

            <div className="mt-7 pt-6 border-t border-[#E3E5DF]">
              <h3 className="font-display text-lg font-medium text-[#161D1C]">
                Areas of Clinical Focus
              </h3>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#4E5B59]">
                {LEAD_DENTIST.clinicalFocus.map((area) => (
                  <li
                    key={area}
                    className="py-1.5 border-b border-[#E3E5DF] last:border-b-0 sm:border-b"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#163C3B] text-white text-sm font-medium hover:bg-[#0F2B2A] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Book Consultation with Dr. Ashna</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              {compact && (
                <Link
                  to="/dentist"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#163C3B] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Full Clinician Profile</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
