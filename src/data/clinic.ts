export const CLINIC_MEDIA = {
  heroReception: '/src/assets/images/hero_dental_clinic_1796638072670.jpg',
  treatmentSuite: '/src/assets/images/treatment_suite_1796638074759.jpg',
  cosmeticSmile: '/src/assets/images/cosmetic_smile_care_1796638075908.jpg',
  clinicLounge: '/src/assets/images/clinic_lounge_1796638074551.jpg',
  orthodonticsAligners: '/src/assets/images/orthodontics_aligners_1796638077538.jpg',
} as const;

export const CLINIC_INFO = {
  name: 'The Maison Dental',
  category: 'Multi-speciality Dental Clinic',
  locationShort: 'Bandra West, Mumbai',
  address: {
    line1: '101, Kailash Enclave, 565, National College Lane',
    line2: 'Bandra West, Mumbai, Maharashtra 400052, India',
    full: '101, Kailash Enclave, 565, National College Lane, Bandra West, Mumbai, Maharashtra 400052, India',
    landmark: 'Opposite Happy in the Head Hair Studio',
  },
  phoneDisplay: '+91 93265 76616',
  phoneHref: 'tel:+919326576616',
  whatsappNumber: '919326576616',
  hours: {
    days: 'Monday – Saturday',
    time: '10:00 AM – 8:00 PM',
    sunday: 'Sunday: Closed',
    note: 'Evening timings may occasionally extend to 8:30 PM on select directory listings. Please call ahead to confirm late-evening availability.',
  },
  consultationNote:
    'Consultation fee is listed at ₹500 on Practo. Please confirm current consultation and treatment estimates directly with the clinic prior to your visit.',
  links: {
    googleMaps:
      'https://www.google.com/maps/place/The+Maison+Dental/@19.064025,72.8343136,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7c9773409aa35:0x738a4e2b154b9b20!8m2!3d19.064025!4d72.8368885!16s%2Fg%2F11k3z4l4mc',
    googleMapsEmbed:
      'https://maps.google.com/maps?q=19.064025,72.8368885+(The+Maison+Dental)&t=&z=16&ie=UTF8&iwloc=B&output=embed',
    justdial:
      'https://www.justdial.com/Mumbai/The-Maison-Dental-Opposite-Happy-In-The-Head-Hair-Studio-Bandra-West/022PXX22-XX22-230226101053-B8Q6_BZDET',
    practo: 'https://www.practo.com/mumbai/clinic/the-maison-dental-bandra-west',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const LEAD_DENTIST = {
  name: 'Dr. Ashna Godhwani',
  qualification: 'BDS',
  role: 'Dental Surgeon · Cosmetic/Aesthetic Dentist',
  shortBio:
    'Dr. Ashna Godhwani leads clinical care at The Maison Dental in Bandra West, focusing on thoughtful diagnosis, calm chairside communication, and tailored general and cosmetic dentistry.',
  extendedBio: [
    'At The Maison Dental, Dr. Ashna Godhwani (BDS) brings a measured, patient-first approach to every consultation—taking time to explain oral health findings clearly and outline practical treatment choices before any procedure begins.',
    'Her clinical focus spans routine preventive dentistry, restorative procedures including fillings, crowns, and root canal care, as well as conservative aesthetic treatments such as teeth whitening, veneers, and smile designing.',
    'Every care plan is developed individually following an in-clinic examination, with emphasis on patient comfort, clear expectations, and long-term oral health.',
  ],
  clinicalFocus: [
    'Preventive Examinations & Oral Health Planning',
    'Cosmetic & Aesthetic Smile Care',
    'Restorative Dentistry & Root Canal Care',
    'Teeth Whitening & Conservative Veneers',
    'Patient-Centred Consultation & Follow-Up Care',
  ],
  languages: 'Consultations available in Bandra West by appointment',
} as const;

export interface GalleryItem {
  id: string;
  title: string;
  area: 'Reception' | 'Treatment Suite' | 'Waiting Lounge' | 'Clinical Care';
  caption: string;
  image: string;
  alt: string;
  illustrativeNote: string;
}

export const CLINIC_GALLERY: GalleryItem[] = [
  {
    id: 'reception-area',
    title: 'Calm Arrival & Reception',
    area: 'Reception',
    caption:
      'A composed, welcoming check-in environment designed to put patients at ease from the moment they arrive on National College Lane.',
    image: CLINIC_MEDIA.heroReception,
    alt: 'Illustrative sunlit boutique dental reception interior with travertine desk and sage cabinetry',
    illustrativeNote: 'Illustrative dental interior photography',
  },
  {
    id: 'treatment-suite',
    title: 'Modern Clinical Treatment Suite',
    area: 'Treatment Suite',
    caption:
      'Clean, clutter-free clinical rooms structured around ergonomic patient comfort and organised treatment workflows.',
    image: CLINIC_MEDIA.treatmentSuite,
    alt: 'Illustrative modern dental treatment suite with pearl-white chair and diffused natural daylight',
    illustrativeNote: 'Illustrative clinical environment photography',
  },
  {
    id: 'waiting-lounge',
    title: 'Quiet Waiting Lounge',
    area: 'Waiting Lounge',
    caption:
      'Soft natural lighting and quiet seating allow patients to relax comfortably before consultations and follow-up visits.',
    image: CLINIC_MEDIA.clinicLounge,
    alt: 'Illustrative serene dental waiting lounge with cream seating and muted sage walls',
    illustrativeNote: 'Illustrative waiting area photography',
  },
  {
    id: 'cosmetic-care',
    title: 'Natural Aesthetic Focus',
    area: 'Clinical Care',
    caption:
      'Conservative cosmetic and aesthetic planning aimed at healthy, natural-looking smiles tailored to each individual.',
    image: CLINIC_MEDIA.cosmeticSmile,
    alt: 'Illustrative portrait highlighting natural, healthy dental aesthetics in morning light',
    illustrativeNote: 'Illustrative smile care photography',
  },
  {
    id: 'orthodontic-precision',
    title: 'Orthodontic & Aligner Consultations',
    area: 'Clinical Care',
    caption:
      'Structured orthodontic consultations covering both braces and discreet clear aligner options following clinical assessment.',
    image: CLINIC_MEDIA.orthodonticsAligners,
    alt: 'Illustrative studio photograph of clear orthodontic aligner trays on honed stone',
    illustrativeNote: 'Illustrative orthodontic treatment photography',
  },
];

export interface ReviewPlatformSummary {
  id: string;
  platform: 'Google Maps' | 'Practo' | 'Justdial';
  url: string;
  themeTitle: string;
  summary: string;
  highlights: string[];
}

export const VERIFIED_REVIEW_PLATFORMS: ReviewPlatformSummary[] = [
  {
    id: 'practo',
    platform: 'Practo',
    url: CLINIC_INFO.links.practo,
    themeTitle: 'Gentle Chairside Manner & Clear Explanations',
    summary:
      'Verified patient feedback on Practo highlights calm, unrushed consultations with Dr. Ashna Godhwani, clear explanations before procedures, and comfortable root canal, extraction, and restorative visits.',
    highlights: [
      'Unrushed explanations of diagnosis and options',
      'Gentle approach during routine and restorative procedures',
      'Attentive post-treatment follow-up communication',
    ],
  },
  {
    id: 'google-maps',
    platform: 'Google Maps',
    url: CLINIC_INFO.links.googleMaps,
    themeTitle: 'Convenient Bandra West Location & Clinic Ambience',
    summary:
      'Patients reviewing The Maison Dental on Google Maps note the clean, well-maintained interiors and easy accessibility on National College Lane, opposite Happy in the Head Hair Studio.',
    highlights: [
      'Spotless, calm clinic environment',
      'Accessible Bandra West address with clear landmark',
      'Direct access to live ratings and patient reviews on Google',
    ],
  },
  {
    id: 'justdial',
    platform: 'Justdial',
    url: CLINIC_INFO.links.justdial,
    themeTitle: 'General, Cosmetic & Multi-Speciality Care',
    summary:
      'Public listing feedback on Justdial reflects patient visits across routine check-ups, teeth cleaning, cosmetic smile care, and orthodontic enquiries in Bandra West.',
    highlights: [
      'Routine examinations alongside cosmetic care',
      'Helpful appointment coordination over phone',
      'Read verified public listings directly on Justdial',
    ],
  },
];

export interface ClinicFaq {
  question: string;
  answer: string;
  category: 'Clinic & Visits' | 'General Care' | 'Cosmetic & Orthodontics' | 'Restorative & Implants';
}

export const CLINIC_FAQS: ClinicFaq[] = [
  {
    category: 'Clinic & Visits',
    question: 'What happens during my first dental visit at The Maison Dental?',
    answer:
      'Your initial appointment focuses on listening to your concerns, reviewing relevant medical and dental history, and performing a thorough clinical oral examination. Dr. Ashna Godhwani will explain any findings clearly and discuss suitable next steps, timelines, and estimated costs before any treatment proceeds.',
  },
  {
    category: 'Clinic & Visits',
    question: 'Where is The Maison Dental located in Bandra West, Mumbai?',
    answer:
      'We are located at 101, Kailash Enclave, 565, National College Lane, Bandra West, Mumbai 400052—directly opposite Happy in the Head Hair Studio. You can open our exact pin on Google Maps for turn-by-turn directions.',
  },
  {
    category: 'Clinic & Visits',
    question: 'How do I book an appointment and confirm my preferred slot?',
    answer:
      'You can submit an appointment request through our online booking form, message us on WhatsApp, or call +91 93265 76616 during clinic hours (Monday to Saturday, 10:00 AM to 8:00 PM). Submitting the online form sends an enquiry; our front desk will contact you to confirm your appointment slot.',
  },
  {
    category: 'General Care',
    question: 'How often should I schedule professional teeth cleaning and a check-up?',
    answer:
      'For many adults, a routine check-up and professional scaling every six months helps monitor gum health and detect minor concerns early. Depending on your individual oral health, gum condition, or restorations, your dentist may recommend a tailored interval.',
  },
  {
    category: 'General Care',
    question: 'Is root canal treatment painful?',
    answer:
      'Root canal treatment is performed under local anaesthesia to keep the area numb and comfortable while relieving infection or inflammation inside the tooth. Mild tenderness for a couple of days afterward is common and usually managed with guidance provided by your dentist.',
  },
  {
    category: 'Cosmetic & Orthodontics',
    question: 'How do I decide between traditional braces and clear aligners?',
    answer:
      'Both braces and clear aligners move teeth gradually, but suitability depends on bite complexity, tooth alignment goals, and daily wear commitment. During an orthodontic consultation, your dentist examines your teeth and discusses which approach fits your clinical needs.',
  },
  {
    category: 'Cosmetic & Orthodontics',
    question: 'Is professional teeth whitening suitable for everyone?',
    answer:
      'Suitability depends on enamel health, existing fillings or crowns (which do not change shade with whitening gels), and gum condition. An examination before whitening helps ensure the treatment is appropriate and minimises temporary tooth sensitivity.',
  },
  {
    category: 'Restorative & Implants',
    question: 'Who is a candidate for dental implants?',
    answer:
      'Dental implants are used to replace missing teeth when gum health and jawbone support are suitable. A clinical examination and appropriate diagnostic imaging are required to assess bone volume, overall health factors, and treatment timelines before recommending implants.',
  },
  {
    category: 'Clinic & Visits',
    question: 'What are the clinic opening hours and consultation charges?',
    answer:
      'The Maison Dental is open Monday to Saturday from 10:00 AM to 8:00 PM (select listings note 8:30 PM; please call ahead to confirm evening timings). Consultation fees are listed at ₹500 on Practo—please verify current consultation fees directly with the clinic when scheduling.',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Unrushed, Patient-Focused Consultations',
    description:
      'Every visit begins with listening closely to your symptoms, aesthetic preferences, and comfort needs before discussing clinical options.',
  },
  {
    number: '02',
    title: 'Individualised Treatment Planning',
    description:
      'No two smiles are identical. Care plans are sequenced transparently around your oral health priorities, schedule, and long-term maintenance.',
  },
  {
    number: '03',
    title: 'General & Cosmetic Dentistry Under One Roof',
    description:
      'From routine check-ups, cleanings, and fillings to smile designing, veneers, aligners, and implants, care is coordinated smoothly at one Bandra West clinic.',
  },
  {
    number: '04',
    title: 'Clear Clinical Communication',
    description:
      'We explain findings, procedure stages, aftercare, and fee estimates in plain language so you can make informed decisions without pressure.',
  },
  {
    number: '05',
    title: 'Calm Bandra West Environment',
    description:
      'Situated on National College Lane opposite Happy in the Head Hair Studio, the clinic is designed to feel composed, hygienic, and easy to reach.',
  },
] as const;
