import { Clock, MapPin, Phone } from 'lucide-react';
import { AppointmentForm } from '../components/AppointmentForm';
import { PageHeader } from '../components/PageHeader';
import { CLINIC_INFO, LEAD_DENTIST } from '../data/clinic';
import { usePageMeta } from '../utils/seo';

interface BookAppointmentProps {
  selectedTreatment: string;
}

export function BookAppointment({ selectedTreatment }: BookAppointmentProps) {
  usePageMeta({
    title: 'Book Dental Appointment in Bandra West | The Maison Dental',
    description:
      'Request an appointment with Dr. Ashna Godhwani (BDS) at The Maison Dental, National College Lane, Bandra West, Mumbai. Online request, WhatsApp, and phone booking.',
    path: '/book-appointment',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Book Appointment', path: '/book-appointment' },
    ],
  });

  return (
    <>
      <PageHeader
        eyebrow="Appointment Request"
        title="Schedule your visit at The Maison Dental."
        description="Choose your preferred treatment, date, and time window. Our Bandra West reception team confirms every appointment directly by phone or WhatsApp."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Book Appointment', path: '/book-appointment' },
        ]}
      />

      <section className="py-14 lg:py-20 bg-[#FAF9F6]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <AppointmentForm initialTreatment={selectedTreatment} />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E3E5DF] rounded-xl p-7 space-y-5">
              <h2 className="font-display text-2xl font-medium text-[#161D1C]">
                Clinic Visit Information
              </h2>

              <div className="flex items-start gap-3 text-sm text-[#4E5B59]">
                <MapPin className="w-4 h-4 text-[#163C3B] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#161D1C]">Address</p>
                  <p className="mt-0.5 leading-relaxed">{CLINIC_INFO.address.full}</p>
                  <p className="text-xs text-[#2B5956] mt-1">{CLINIC_INFO.address.landmark}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#4E5B59] pt-4 border-t border-[#E3E5DF]">
                <Clock className="w-4 h-4 text-[#163C3B] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#161D1C]">Opening Hours</p>
                  <p className="mt-0.5 tabular-nums">
                    {CLINIC_INFO.hours.days}: {CLINIC_INFO.hours.time}
                  </p>
                  <p className="text-xs mt-1">{CLINIC_INFO.hours.sunday}</p>
                  <p className="text-xs mt-1.5 leading-relaxed">{CLINIC_INFO.hours.note}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#4E5B59] pt-4 border-t border-[#E3E5DF]">
                <Phone className="w-4 h-4 text-[#163C3B] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#161D1C]">Speak to Reception</p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-block mt-0.5 font-semibold text-[#163C3B] hover:underline tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[#EDF2F1] border border-[#D6E0DD] rounded-xl p-6 text-sm text-[#4E5B59] leading-relaxed">
              <p className="font-semibold text-[#161D1C]">
                Lead Clinician: {LEAD_DENTIST.name}, {LEAD_DENTIST.qualification}
              </p>
              <p className="mt-1.5">{CLINIC_INFO.consultationNote}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
