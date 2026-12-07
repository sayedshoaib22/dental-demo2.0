import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinic';

export function ContactSection() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello The Maison Dental, I have an enquiry about visiting your Bandra West clinic.'
  );

  return (
    <section className="py-16 lg:py-24 bg-[#FAF9F6] border-b border-[#E3E5DF]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Clinic Address & Direct Contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#E3E5DF] rounded-xl p-7 sm:p-9">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#2B5956]">
                Visit Our Bandra West Clinic
              </p>
              <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.4rem)] font-medium text-[#161D1C] leading-[1.15] mt-2">
                Location, Hours & Direct Contact
              </h2>

              <div className="mt-7 space-y-6 divide-y divide-[#E3E5DF]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#163C3B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#161D1C]">Address</p>
                    <address className="not-italic text-sm leading-relaxed text-[#4E5B59] mt-1">
                      {CLINIC_INFO.address.line1}
                      <br />
                      {CLINIC_INFO.address.line2}
                    </address>
                    <p className="text-xs text-[#2B5956] mt-1.5">
                      Landmark: {CLINIC_INFO.address.landmark}
                    </p>
                  </div>
                </div>

                <div className="pt-5 flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#163C3B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#161D1C]">Phone & Reception</p>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="inline-block text-base font-semibold text-[#163C3B] hover:underline mt-1 tabular-nums"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                    <p className="text-xs text-[#4E5B59] mt-1">
                      Direct calls and appointment enquiries during clinic hours
                    </p>
                  </div>
                </div>

                <div className="pt-5 flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#163C3B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#161D1C]">Opening Hours</p>
                    <p className="text-sm font-medium text-[#161D1C] mt-1 tabular-nums">
                      {CLINIC_INFO.hours.days}: {CLINIC_INFO.hours.time}
                    </p>
                    <p className="text-xs text-[#4E5B59] mt-0.5">{CLINIC_INFO.hours.sunday}</p>
                    <p className="text-xs text-[#4E5B59] mt-2 leading-relaxed">
                      {CLINIC_INFO.hours.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E3E5DF] flex flex-wrap items-center gap-3">
              <a
                href={CLINIC_INFO.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#163C3B] text-white text-sm font-medium hover:bg-[#0F2B2A] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#163C3B]/25 text-[#163C3B] text-sm font-medium hover:bg-[#EDF2F1] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Clinic</span>
              </a>
            </div>
          </div>

          {/* Interactive Google Map Embed */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 min-h-[360px] lg:min-h-[460px] rounded-xl overflow-hidden border border-[#E3E5DF] bg-[#EDF2F1]">
              <iframe
                title="The Maison Dental Bandra West Mumbai location on Google Maps"
                src={CLINIC_INFO.links.googleMapsEmbed}
                className="w-full h-full min-h-[360px] lg:min-h-[460px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
