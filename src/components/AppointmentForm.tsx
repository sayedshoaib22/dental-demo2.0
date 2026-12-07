import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinic';
import { TREATMENTS } from '../data/treatments';

interface AppointmentFormProps {
  initialTreatment?: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  treatment: string;
  date: string;
  timeSlot: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  date?: string;
}

const TIME_SLOTS = [
  'Morning (10:00 AM – 1:00 PM)',
  'Afternoon (1:00 PM – 4:30 PM)',
  'Evening (4:30 PM – 8:00 PM)',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function AppointmentForm({ initialTreatment = '' }: AppointmentFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    treatment: initialTreatment || 'General Consultation / Dental Check-up',
    date: '',
    timeSlot: TIME_SLOTS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    if (initialTreatment) {
      setForm((prev) => ({ ...prev, treatment: initialTreatment }));
    }
  }, [initialTreatment]);

  const validate = (state: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!state.name.trim() || state.name.trim().length < 2) {
      next.name = 'Please enter the patient’s full name.';
    }
    const digitsOnly = state.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (state.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
      next.email = 'Please enter a valid email address or leave this field blank.';
    }
    if (!state.date) {
      next.date = 'Please select a preferred appointment date.';
    } else {
      const selectedDay = new Date(`${state.date}T00:00:00`).getDay();
      if (selectedDay === 0) {
        next.date = 'The clinic is closed on Sundays. Please select a Monday–Saturday date.';
      }
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedData({ ...form });
    }, 200);
  };

  const buildRequestMessage = (data: FormState) =>
    [
      'Hello The Maison Dental,',
      'I would like to request an appointment:',
      `• Name: ${data.name}`,
      `• Phone: ${data.phone}`,
      data.email ? `• Email: ${data.email}` : null,
      `• Treatment: ${data.treatment}`,
      `• Preferred Date: ${data.date}`,
      `• Preferred Time: ${data.timeSlot}`,
      data.message ? `• Notes: ${data.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  if (submittedData) {
    const whatsappHref = buildWhatsAppUrl(buildRequestMessage(submittedData));

    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-[#D6E0DD] rounded-xl p-7 sm:p-9"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-[#163C3B] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl font-medium text-[#161D1C]">
              Appointment Request Ready
            </h3>
            <p className="text-sm text-[#4E5B59] mt-2 leading-relaxed">
              Thank you, <span className="font-medium text-[#161D1C]">{submittedData.name}</span>.
              Please note that online enquiries are not automatically confirmed—send your
              details via WhatsApp or call our Bandra West reception desk so our team can
              confirm your exact time slot.
            </p>
          </div>
        </div>

        <dl className="mt-6 pt-6 border-t border-[#E3E5DF] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-xs text-[#4E5B59]">Treatment</dt>
            <dd className="font-medium text-[#161D1C] mt-0.5">{submittedData.treatment}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#4E5B59]">Preferred Date & Time</dt>
            <dd className="font-medium text-[#161D1C] mt-0.5 tabular-nums">
              {submittedData.date} · {submittedData.timeSlot}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#4E5B59]">Contact Number</dt>
            <dd className="font-medium text-[#161D1C] mt-0.5 tabular-nums">
              {submittedData.phone}
            </dd>
          </div>
          {submittedData.email && (
            <div>
              <dt className="text-xs text-[#4E5B59]">Email</dt>
              <dd className="font-medium text-[#161D1C] mt-0.5">{submittedData.email}</dd>
            </div>
          )}
        </dl>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#163C3B] text-white text-sm font-medium hover:bg-[#0F2B2A] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send Request on WhatsApp</span>
          </a>

          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#163C3B]/25 text-[#163C3B] text-sm font-medium hover:bg-[#EDF2F1] transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">Call {CLINIC_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setSubmittedData(null)}
            className="px-3 py-2 text-sm font-medium text-[#4E5B59] hover:text-[#161D1C] cursor-pointer"
          >
            Edit details
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#161D1C] placeholder:text-[#4E5B59]/60 focus:border-[#163C3B] focus:outline-none transition-colors';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#E3E5DF] rounded-xl p-6 sm:p-8"
    >
      <div className="pb-5 mb-6 border-b border-[#E3E5DF]">
        <h3 className="font-display text-2xl font-medium text-[#161D1C]">
          Request an Appointment
        </h3>
        <p className="text-sm text-[#4E5B59] mt-1">
          Share your preferred date and treatment. Our clinic team will confirm availability.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="patient-name" className="block text-xs font-semibold text-[#161D1C] mb-1.5">
            Patient Name <span className="text-[#8B2E2E]">*</span>
          </label>
          <input
            id="patient-name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            className={`${inputBase} ${errors.name ? 'border-[#A63A3A]' : 'border-[#D6E0DD]'}`}
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B2E2E]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="patient-phone" className="block text-xs font-semibold text-[#161D1C] mb-1.5">
            Phone Number <span className="text-[#8B2E2E]">*</span>
          </label>
          <input
            id="patient-phone"
            type="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBase} tabular-nums ${
              errors.phone ? 'border-[#A63A3A]' : 'border-[#D6E0DD]'
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B2E2E]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="patient-email" className="block text-xs font-semibold text-[#161D1C] mb-1.5">
            Email Address <span className="font-normal text-[#4E5B59]">(Optional)</span>
          </label>
          <input
            id="patient-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            className={`${inputBase} ${errors.email ? 'border-[#A63A3A]' : 'border-[#D6E0DD]'}`}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B2E2E]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="patient-treatment"
            className="block text-xs font-semibold text-[#161D1C] mb-1.5"
          >
            Treatment Required
          </label>
          <select
            id="patient-treatment"
            value={form.treatment}
            onChange={(e) => setForm((prev) => ({ ...prev, treatment: e.target.value }))}
            className={`${inputBase} border-[#D6E0DD]`}
          >
            <option value="General Consultation / Dental Check-up">
              General Consultation / Not Sure Yet
            </option>
            {TREATMENTS.map((item) => (
              <option key={item.slug} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="patient-date" className="block text-xs font-semibold text-[#161D1C] mb-1.5">
            Preferred Date <span className="text-[#8B2E2E]">*</span>
          </label>
          <input
            id="patient-date"
            type="date"
            min={getTodayIso()}
            required
            value={form.date}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, date: e.target.value }));
              if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
            }}
            aria-invalid={Boolean(errors.date)}
            className={`${inputBase} tabular-nums ${
              errors.date ? 'border-[#A63A3A]' : 'border-[#D6E0DD]'
            }`}
          />
          {errors.date && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B2E2E]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.date}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="patient-time" className="block text-xs font-semibold text-[#161D1C] mb-1.5">
            Preferred Time
          </label>
          <select
            id="patient-time"
            value={form.timeSlot}
            onChange={(e) => setForm((prev) => ({ ...prev, timeSlot: e.target.value }))}
            className={`${inputBase} border-[#D6E0DD]`}
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="patient-message" className="block text-xs font-semibold text-[#161D1C] mb-1.5">
            Additional Message <span className="font-normal text-[#4E5B59]">(Optional)</span>
          </label>
          <textarea
            id="patient-message"
            rows={3}
            value={form.message}
            onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
            placeholder="Share any symptoms, questions, or scheduling preferences..."
            className={`${inputBase} border-[#D6E0DD] resize-y`}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-[#E3E5DF]">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#163C3B] text-white text-sm font-medium hover:bg-[#0F2B2A] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {submitting ? 'Preparing Request...' : 'Prepare Appointment Request'}
        </button>

        <div className="flex items-center gap-4 text-xs font-medium text-[#4E5B59]">
          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-[#163C3B] hover:underline whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="tabular-nums">Call {CLINIC_INFO.phoneDisplay}</span>
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={buildWhatsAppUrl(
              'Hello The Maison Dental, I would like to book a dental appointment.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#163C3B] hover:underline whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp Desk</span>
          </a>
        </div>
      </div>

      <p className="mt-4 text-xs text-[#4E5B59] leading-relaxed">
        Appointments are confirmed directly by our Bandra West clinic reception. {CLINIC_INFO.consultationNote}
      </p>
    </form>
  );
}
