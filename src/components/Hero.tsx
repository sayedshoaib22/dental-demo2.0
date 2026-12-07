import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, CLINIC_MEDIA, LEAD_DENTIST, buildWhatsAppUrl } from '../data/clinic';
import { Link } from '../utils/router';
import { ClinicImage } from './ClinicImage';

export function Hero() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello The Maison Dental, I would like to enquire about booking a dental appointment in Bandra West.'
  );

  return (
    <section className="bg-[#FAF9F6] border-b border-[#E3E5DF]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Brand Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.12em] text-[#2B5956] mb-4">
              Premium Dental Care in Bandra West, Mumbai
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.1vw,3.75rem)] font-medium leading-[1.09] tracking-[-0.02em] text-[#161D1C]">
              Calm, thoughtful dentistry for healthy, lasting smiles.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.68] text-[#4E5B59] max-w-[56ch]">
              The Maison Dental is a multi-speciality dental clinic on National College Lane,
              Bandra West. Led by Dr. Ashna Godhwani (BDS), we provide unhurried consultations
              across preventive, restorative, orthodontic, and cosmetic dental care.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/book-appointment"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#163C3B] text-white text-sm font-medium hover:bg-[#0F2B2A] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/treatments"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg border border-[#163C3B]/25 bg-white text-[#163C3B] text-sm font-medium hover:bg-[#EDF2F1] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Explore Treatments
              </Link>
            </div>

            {/* Verified Trust Indicators (Clean Unboxed Editorial Metadata) */}
            <div className="mt-9 pt-6 border-t border-[#E3E5DF] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-[#161D1C]">
                  {LEAD_DENTIST.name}, {LEAD_DENTIST.qualification}
                </p>
                <p className="text-[#4E5B59] mt-0.5">{LEAD_DENTIST.role}</p>
              </div>
              <div>
                <p className="font-semibold text-[#161D1C]">National College Lane</p>
                <p className="text-[#4E5B59] mt-0.5">{CLINIC_INFO.address.landmark}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Architectural Clinic Visual */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[470px] rounded-xl overflow-hidden border border-[#E3E5DF] bg-[#EDF2F1]">
              <ClinicImage
                src={CLINIC_MEDIA.heroReception}
                alt="Sunlit boutique dental clinic reception interior inspired by The Maison Dental in Bandra West"
                priority
                aspectClass="h-full"
                className="lg:h-full"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#161D1C]/80 via-[#161D1C]/35 to-transparent px-6 py-5">
                <p className="text-xs font-medium text-white/95">
                  The Maison Dental · Bandra West, Mumbai
                </p>
                <p className="text-[11px] text-white/75 mt-0.5">
                  Illustrative interior photography · Official clinic photographs available upon request
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Clinic Quick-Info Strip Below Hero Split */}
        <div className="mt-10 bg-white border border-[#E3E5DF] rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E3E5DF]">
          <a
            href={CLINIC_INFO.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3.5 p-5 hover:bg-[#FAF9F6] transition-colors"
          >
            <MapPin className="w-4 h-4 text-[#163C3B] mt-1 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#4E5B59]">Clinic Location</p>
              <p className="text-sm font-semibold text-[#161D1C] mt-0.5">
                Kailash Enclave, Bandra West
              </p>
              <p className="text-xs text-[#2B5956] mt-1">Get directions &rarr;</p>
            </div>
          </a>

          <a
            href={CLINIC_INFO.phoneHref}
            className="flex items-start gap-3.5 p-5 hover:bg-[#FAF9F6] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#163C3B] mt-1 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#4E5B59]">Direct Clinic Desk</p>
              <p className="text-sm font-semibold text-[#161D1C] mt-0.5 tabular-nums">
                {CLINIC_INFO.phoneDisplay}
              </p>
              <p className="text-xs text-[#2B5956] mt-1">Call to schedule &rarr;</p>
            </div>
          </a>

          <div className="flex items-start gap-3.5 p-5">
            <Clock className="w-4 h-4 text-[#163C3B] mt-1 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#4E5B59]">{CLINIC_INFO.hours.days}</p>
              <p className="text-sm font-semibold text-[#161D1C] mt-0.5 tabular-nums">
                {CLINIC_INFO.hours.time}
              </p>
              <p className="text-xs text-[#4E5B59] mt-1">Sunday closed</p>
            </div>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3.5 p-5 hover:bg-[#FAF9F6] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#163C3B] mt-1 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#4E5B59]">WhatsApp Enquiry</p>
              <p className="text-sm font-semibold text-[#161D1C] mt-0.5">
                Message Appointment Desk
              </p>
              <p className="text-xs text-[#2B5956] mt-1">Open WhatsApp &rarr;</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
