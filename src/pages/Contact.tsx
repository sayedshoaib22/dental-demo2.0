import { AppointmentForm } from '../components/AppointmentForm';
import { ContactSection } from '../components/ContactSection';
import { PageHeader } from '../components/PageHeader';
import { usePageMeta } from '../utils/seo';

interface ContactProps {
  selectedTreatment: string;
}

export function Contact({ selectedTreatment }: ContactProps) {
  usePageMeta({
    title: 'Contact Us | The Maison Dental – Bandra West, Mumbai',
    description:
      'Contact The Maison Dental at 101, Kailash Enclave, National College Lane, Bandra West, Mumbai. Call +91 93265 76616, message on WhatsApp, or get Google Maps directions.',
    path: '/contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ],
  });

  return (
    <>
      <PageHeader
        eyebrow="Contact & Directions"
        title="Reach The Maison Dental in Bandra West, Mumbai."
        description="Located at 101, Kailash Enclave, 565, National College Lane—opposite Happy in the Head Hair Studio. Call our reception desk, message us on WhatsApp, or send an appointment enquiry."
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />

      <ContactSection />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2B5956]">
              Online Enquiry
            </p>
            <h2 className="font-display text-3xl font-medium text-[#161D1C] mt-2">
              Send an Appointment or Treatment Enquiry
            </h2>
          </div>
          <AppointmentForm initialTreatment={selectedTreatment} />
        </div>
      </section>
    </>
  );
}
