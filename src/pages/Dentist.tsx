import { ArrowRight } from 'lucide-react';
import { AppointmentForm } from '../components/AppointmentForm';
import { DoctorProfile } from '../components/DoctorProfile';
import { PageHeader } from '../components/PageHeader';
import { CLINIC_INFO, LEAD_DENTIST } from '../data/clinic';
import { Link } from '../utils/router';
import { usePageMeta } from '../utils/seo';

export function Dentist() {
  usePageMeta({
    title: 'Dr. Ashna Godhwani (BDS) | Dentist in Bandra West – The Maison Dental',
    description:
      'Meet Dr. Ashna Godhwani (BDS), Dental Surgeon and Cosmetic/Aesthetic Dentist at The Maison Dental in Bandra West, Mumbai.',
    path: '/dentist',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Dentist', path: '/dentist' },
    ],
  });

  return (
    <>
      <PageHeader
        eyebrow="Lead Clinician"
        title={`${LEAD_DENTIST.name}, ${LEAD_DENTIST.qualification}`}
        description="Dental Surgeon and Cosmetic/Aesthetic Dentist providing calm, individualised dental care in Bandra West, Mumbai."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Dentist', path: '/dentist' },
        ]}
      />

      <DoctorProfile compact={false} />

      <section className="py-16 lg:py-24 bg-white border-b border-[#E3E5DF]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#2B5956]">
                Consultation Details
              </p>
              <h2 className="font-display text-3xl font-medium text-[#161D1C] mt-2">
                Schedule your consultation in Bandra West.
              </h2>
              <p className="text-sm sm:text-[15.5px] leading-[1.7] text-[#4E5B59] mt-3">
                Whether you are looking for a routine check-up, relief from tooth sensitivity,
                or advice on cosmetic treatments such as teeth whitening or veneers, you can
                request an appointment with Dr. Ashna Godhwani below.
              </p>
            </div>

            <div className="bg-[#FAF9F6] border border-[#E3E5DF] rounded-xl p-6 space-y-3 text-sm">
              <p>
                <span className="font-semibold text-[#161D1C]">Qualification:</span>{' '}
                {LEAD_DENTIST.qualification}
              </p>
              <p>
                <span className="font-semibold text-[#161D1C]">Clinical Role:</span>{' '}
                {LEAD_DENTIST.role}
              </p>
              <p>
                <span className="font-semibold text-[#161D1C]">Clinic Hours:</span>{' '}
                <span className="tabular-nums">
                  {CLINIC_INFO.hours.days}, {CLINIC_INFO.hours.time}
                </span>
              </p>
              <p className="text-xs text-[#4E5B59] pt-2 border-t border-[#E3E5DF]">
                {CLINIC_INFO.consultationNote}
              </p>
            </div>

            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#163C3B] hover:underline"
            >
              <span>Browse all treatments</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <AppointmentForm initialTreatment="General Consultation / Dental Check-up" />
          </div>
        </div>
      </section>
    </>
  );
}
