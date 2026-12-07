import { CLINIC_MEDIA } from './clinic';

export type TreatmentCategory =
  | 'Preventive & General'
  | 'Restorative & Implants'
  | 'Cosmetic & Aesthetic'
  | 'Orthodontics'
  | 'Oral Surgery';

export interface TreatmentFaq {
  question: string;
  answer: string;
}

export interface Treatment {
  slug: string;
  name: string;
  shortTitle: string;
  category: TreatmentCategory;
  featured: boolean;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  benefits: string[];
  suitability: string;
  procedureSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  faqs: TreatmentFaq[];
  relatedSlugs: string[];
}

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  'Preventive & General',
  'Cosmetic & Aesthetic',
  'Restorative & Implants',
  'Orthodontics',
  'Oral Surgery',
];

export const TREATMENTS: Treatment[] = [
  {
    slug: 'general-dentistry',
    name: 'General Dentistry',
    shortTitle: 'General Dentistry',
    category: 'Preventive & General',
    featured: true,
    summary:
      'Comprehensive everyday dental care focused on prevention, early diagnosis, and maintaining long-term oral health for adults and families.',
    intro:
      'General dentistry forms the foundation of lasting oral health. At The Maison Dental in Bandra West, general dental consultations combine careful clinical examinations with preventive advice and conservative restorative care.',
    image: CLINIC_MEDIA.treatmentSuite,
    imageAlt: 'Modern dental treatment suite for general dentistry consultations',
    benefits: [
      'Early detection of tooth decay, enamel wear, and gum inflammation',
      'Coordinated preventive and restorative care in one clinic',
      'Practical home-care guidance tailored to your daily routine',
      'Clear long-term monitoring of existing fillings, crowns, and gums',
    ],
    suitability:
      'Suitable for patients seeking routine preventive care, ongoing dental maintenance, or an initial assessment for tooth sensitivity or discomfort.',
    procedureSteps: [
      {
        step: '01',
        title: 'History & Oral Assessment',
        detail: 'Discussion of any sensitivity, bleeding gums, or dental goals followed by a gentle examination of teeth and gums.',
      },
      {
        step: '02',
        title: 'Diagnostic Clarification',
        detail: 'Where clinically indicated, diagnostic checks help assess tooth structure and supporting tissues accurately.',
      },
      {
        step: '03',
        title: 'Personalised Care Plan',
        detail: 'Clear walkthrough of preventive hygiene measures and any recommended restorative treatments before proceeding.',
      },
    ],
    faqs: [
      {
        question: 'When should I book a general dental consultation?',
        answer: 'Routine visits every six months are commonly advised, or sooner if you experience sensitivity, pain, chipped enamel, or gum bleeding.',
      },
      {
        question: 'Will treatment always start on the same day?',
        answer: 'Simple preventive procedures can often be completed promptly if appropriate, while complex treatments are scheduled after you review and approve your care plan.',
      },
    ],
    relatedSlugs: ['dental-check-ups', 'teeth-cleaning', 'dental-fillings'],
  },
  {
    slug: 'dental-check-ups',
    name: 'Dental Check-ups',
    shortTitle: 'Dental Check-ups',
    category: 'Preventive & General',
    featured: false,
    summary:
      'Thorough routine examinations to assess teeth, gums, bite alignment, and existing restorations before minor issues progress.',
    intro:
      'Regular dental check-ups allow subtle changes in enamel, gum health, or old restorations to be spotted early—when management is typically simpler and more conservative.',
    image: CLINIC_MEDIA.treatmentSuite,
    imageAlt: 'Dental examination chair prepared for routine check-ups',
    benefits: [
      'Thorough inspection of teeth, gums, and oral soft tissues',
      'Monitoring of prior fillings, crowns, and dental work',
      'Opportunity to ask questions about sensitivity or cosmetic goals',
      'Helps reduce the likelihood of unexpected dental emergencies',
    ],
    suitability:
      'Recommended for all age groups on a regular schedule determined during your consultation.',
    procedureSteps: [
      {
        step: '01',
        title: 'Review of Dental & Medical History',
        detail: 'Understanding medications, allergies, and any recent dental changes.',
      },
      {
        step: '02',
        title: 'Comprehensive Oral Examination',
        detail: 'Visual and clinical evaluation of enamel surfaces, gum margins, and bite contacts.',
      },
      {
        step: '03',
        title: 'Discussion & Recall Guidance',
        detail: 'Plain-language summary of findings and recommended interval for your next check-up.',
      },
    ],
    faqs: [
      {
        question: 'How long does a routine check-up take?',
        answer: 'Most initial consultations take around 20 to 30 minutes, allowing ample time for examination and questions.',
      },
      {
        question: 'Should I visit even if nothing hurts?',
        answer: 'Yes. Early decay and gum inflammation often develop silently before causing noticeable discomfort.',
      },
    ],
    relatedSlugs: ['teeth-cleaning', 'general-dentistry', 'dental-fillings'],
  },
  {
    slug: 'teeth-cleaning',
    name: 'Teeth Cleaning',
    shortTitle: 'Teeth Cleaning',
    category: 'Preventive & General',
    featured: true,
    summary:
      'Professional scaling and polishing to remove plaque, tartar build-up, and surface staining while supporting healthy gums.',
    intro:
      'Even diligent brushing and flossing can leave hardened tartar (calculus) along the gumline and between teeth. Professional teeth cleaning gently removes these deposits and polishes enamel surfaces.',
    image: CLINIC_MEDIA.heroReception,
    imageAlt: 'Calm dental clinic space for preventive teeth cleaning visits',
    benefits: [
      'Removes hardened tartar that daily brushing cannot clear',
      'Supports healthier gums and helps reduce gum bleeding',
      'Lifts everyday surface stains from tea, coffee, or food',
      'Leaves teeth feeling noticeably smoother and fresher',
    ],
    suitability:
      'Appropriate for most patients as part of regular preventive maintenance, with frequency tailored to individual gum health.',
    procedureSteps: [
      {
        step: '01',
        title: 'Gum & Plaque Assessment',
        detail: 'Checking areas of tartar accumulation and gum sensitivity before beginning.',
      },
      {
        step: '02',
        title: 'Gentle Ultrasonic Scaling',
        detail: 'Careful removal of plaque and calculus along the teeth and gum margins.',
      },
      {
        step: '03',
        title: 'Enamel Polishing & Hygiene Tips',
        detail: 'Smooth polishing to remove surface stains, followed by tailored brushing and interdental care advice.',
      },
    ],
    faqs: [
      {
        question: 'Does professional scaling weaken tooth enamel?',
        answer: 'No. Scaling targets hardened tartar deposits on the tooth surface rather than removing healthy enamel.',
      },
      {
        question: 'Will my teeth feel sensitive after cleaning?',
        answer: 'Mild, temporary sensitivity to cold drinks can occasionally occur for a day or two, particularly if significant tartar was removed.',
      },
    ],
    relatedSlugs: ['dental-check-ups', 'teeth-whitening', 'general-dentistry'],
  },
  {
    slug: 'dental-fillings',
    name: 'Dental Fillings',
    shortTitle: 'Dental Fillings',
    category: 'Restorative & Implants',
    featured: false,
    summary:
      'Tooth-coloured restorative fillings designed to repair cavities, minor chips, and worn enamel while blending naturally.',
    intro:
      'When decay or minor fracture compromises part of a tooth, a dental filling restores strength, seals the surface against bacteria, and maintains a comfortable bite.',
    image: CLINIC_MEDIA.treatmentSuite,
    imageAlt: 'Clinical room for conservative tooth-coloured dental fillings',
    benefits: [
      'Restores tooth structure affected by cavities or minor chipping',
      'Tooth-coloured composite materials blend discreetly with natural enamel',
      'Helps stop decay from progressing deeper toward the tooth nerve',
      'Preserves healthy surrounding tooth structure conservatively',
    ],
    suitability:
      'Suitable for small-to-moderate cavities, worn biting edges, or replacing worn-out older restorations following examination.',
    procedureSteps: [
      {
        step: '01',
        title: 'Assessment & Comfort Preparation',
        detail: 'Confirming the extent of decay and using local anaesthesia where needed for comfort.',
      },
      {
        step: '02',
        title: 'Decay Removal & Shade Matching',
        detail: 'Gently clearing decayed tooth tissue and selecting a composite shade matched to your tooth.',
      },
      {
        step: '03',
        title: 'Layered Placement & Bite Polish',
        detail: 'Bonding, curing, shaping, and polishing the filling so your bite feels smooth and natural.',
      },
    ],
    faqs: [
      {
        question: 'How soon can I eat after a tooth-coloured filling?',
        answer: 'Composite fillings harden immediately under curing light; if local anaesthesia was used, wait until numbness wears off before chewing.',
      },
      {
        question: 'How long do dental fillings last?',
        answer: 'Longevity varies based on filling size, bite forces, and oral hygiene habits; regular check-ups help monitor their condition.',
      },
    ],
    relatedSlugs: ['root-canal-treatment', 'dental-crowns', 'dental-check-ups'],
  },
  {
    slug: 'root-canal-treatment',
    name: 'Root Canal Treatment',
    shortTitle: 'Root Canal Treatment',
    category: 'Restorative & Implants',
    featured: true,
    summary:
      'Careful endodontic therapy aimed at relieving toothache, treating deep infection, and preserving your natural tooth.',
    intro:
      'When deep decay, cracks, or trauma reach the inner pulp of a tooth, root canal treatment removes infected tissue, disinfects the root canals, and seals the tooth so it can remain functional.',
    image: CLINIC_MEDIA.treatmentSuite,
    imageAlt: 'Modern dental suite equipped for calm root canal treatment in Bandra West',
    benefits: [
      'Aims to preserve your natural tooth rather than extracting it',
      'Relieves pain and inflammation caused by deep pulp infection',
      'Performed under local anaesthesia with patient comfort prioritised',
      'Supports long-term chewing function when properly restored',
    ],
    suitability:
      'Evaluated for teeth with deep cavities, lingering heat or cold sensitivity, swelling, or infection confirmed through clinical assessment.',
    procedureSteps: [
      {
        step: '01',
        title: 'Diagnosis & Local Anaesthesia',
        detail: 'Clinical testing and thorough numbing of the tooth so the procedure remains comfortable.',
      },
      {
        step: '02',
        title: 'Cleaning & Disinfection',
        detail: 'Removing inflamed or infected pulp tissue and carefully cleaning and shaping the root canals.',
      },
      {
        step: '03',
        title: 'Sealing & Final Restoration',
        detail: 'Sealing the canals and planning a protective filling or dental crown where clinically indicated.',
      },
    ],
    faqs: [
      {
        question: 'How many visits does a root canal take?',
        answer: 'Depending on tooth anatomy and infection severity, treatment may be completed in a single visit or staged across two or more appointments.',
      },
      {
        question: 'Will I need a crown after a root canal?',
        answer: 'Back teeth and heavily restored teeth commonly benefit from a protective crown; your dentist will advise based on remaining tooth strength.',
      },
    ],
    relatedSlugs: ['dental-crowns', 'dental-fillings', 'dental-implants'],
  },
  {
    slug: 'cosmetic-dentistry',
    name: 'Cosmetic Dentistry',
    shortTitle: 'Cosmetic Dentistry',
    category: 'Cosmetic & Aesthetic',
    featured: true,
    summary:
      'Refined aesthetic treatments designed to enhance tooth shade, symmetry, and proportions while preserving a natural appearance.',
    intro:
      'Cosmetic dentistry at The Maison Dental focuses on subtle, harmonious improvements tailored to your facial proportions and personal preferences—never an overly artificial look.',
    image: CLINIC_MEDIA.cosmeticSmile,
    imageAlt: 'Natural, balanced smile representing conservative cosmetic dentistry',
    benefits: [
      'Addresses discolouration, minor gaps, uneven edges, or worn enamel',
      'Personalised aesthetic planning guided by Dr. Ashna Godhwani',
      'Options ranging from simple whitening to veneers and smile designing',
      'Prioritises underlying tooth and gum health before aesthetic steps',
    ],
    suitability:
      'Ideal for adults wishing to refine the brightness, shape, or balance of their smile once healthy gums and teeth are confirmed.',
    procedureSteps: [
      {
        step: '01',
        title: 'Aesthetic Consultation',
        detail: 'Understanding what you like about your smile and which specific details you would like to refine.',
      },
      {
        step: '02',
        title: 'Health Check & Options Review',
        detail: 'Ensuring oral health is stable and comparing conservative treatment pathways clearly.',
      },
      {
        step: '03',
        title: 'Phased Aesthetic Care',
        detail: 'Carrying out agreed treatments with careful attention to natural shade, texture, and bite comfort.',
      },
    ],
    faqs: [
      {
        question: 'How do I know which cosmetic option suits me best?',
        answer: 'A consultation helps determine whether gentle whitening, bonding, clear aligners, veneers, or a combined approach best meets your goals.',
      },
      {
        question: 'Does cosmetic dentistry require shaving down healthy teeth?',
        answer: 'Not always. Many aesthetic improvements use minimal-intervention techniques like whitening, aligners, or conservative bonding.',
      },
    ],
    relatedSlugs: ['teeth-whitening', 'smile-designing', 'veneers'],
  },
  {
    slug: 'teeth-whitening',
    name: 'Teeth Whitening',
    shortTitle: 'Teeth Whitening',
    category: 'Cosmetic & Aesthetic',
    featured: true,
    summary:
      'Dentist-supervised teeth brightening to lift everyday discolouration safely with guidance tailored to enamel sensitivity.',
    intro:
      'Over time, tea, coffee, spices, and natural ageing can dull tooth brightness. Professional teeth whitening under clinical supervision assesses your enamel first to help achieve a fresher, even shade.',
    image: CLINIC_MEDIA.cosmeticSmile,
    imageAlt: 'Natural bright smile following dentist-supervised teeth whitening care',
    benefits: [
      'Clinical assessment beforehand ensures gums and teeth are healthy',
      'Supervised whitening concentrations tailored to enamel sensitivity',
      'Lifts deeper discolouration beyond routine polishing',
      'Clear aftercare advice to help maintain brightness',
    ],
    suitability:
      'Suitable for patients with healthy natural enamel and gums; existing crowns, veneers, or tooth-coloured fillings do not whiten with bleaching gels.',
    procedureSteps: [
      {
        step: '01',
        title: 'Enamel & Shade Evaluation',
        detail: 'Checking tooth health, noting baseline shade, and addressing any plaque build-up beforehand.',
      },
      {
        step: '02',
        title: 'Gum Protection & Whitening Application',
        detail: 'Protecting soft tissues carefully before applying professional whitening gel under supervision.',
      },
      {
        step: '03',
        title: 'Post-Treatment Sensitivity & Care Guidance',
        detail: 'Reviewing shade progress and sharing food, drink, and sensitivity-care recommendations.',
      },
    ],
    faqs: [
      {
        question: 'How bright will my teeth become?',
        answer: 'Whitening results vary naturally depending on enamel thickness, starting shade, and stain type. Your dentist will discuss realistic expectations before starting.',
      },
      {
        question: 'Is tooth sensitivity normal after whitening?',
        answer: 'Temporary mild sensitivity can occur for 24 to 48 hours and typically settles quickly with desensitising toothpaste and avoiding extreme temperatures.',
      },
    ],
    relatedSlugs: ['teeth-cleaning', 'cosmetic-dentistry', 'veneers'],
  },
  {
    slug: 'smile-designing',
    name: 'Smile Designing',
    shortTitle: 'Smile Designing',
    category: 'Cosmetic & Aesthetic',
    featured: false,
    summary:
      'Comprehensive aesthetic planning combining tooth alignment, shape, shade, and gum harmony into one coordinated plan.',
    intro:
      'Smile designing looks at your teeth, gums, lip line, and facial symmetry together—allowing multiple small concerns such as uneven edges, gaps, or discolouration to be addressed harmoniously.',
    image: CLINIC_MEDIA.cosmeticSmile,
    imageAlt: 'Harmonious smile aesthetics created through personalised smile designing',
    benefits: [
      'Holistic assessment of smile proportions, tooth contours, and colour',
      'Combines only the treatments genuinely needed for your goals',
      'Step-by-step staging so you understand timelines and costs clearly',
      'Focuses on both visual harmony and comfortable bite function',
    ],
    suitability:
      'Well suited for patients considering multiple aesthetic refinements—such as whitening alongside aligners, bonding, or veneers.',
    procedureSteps: [
      {
        step: '01',
        title: 'Smile & Facial Analysis',
        detail: 'Detailed discussion of your aesthetic preferences paired with clinical examination.',
      },
      {
        step: '02',
        title: 'Coordinated Treatment Blueprint',
        detail: 'Sequencing preventive, orthodontic, or restorative steps in the most conservative order.',
      },
      {
        step: '03',
        title: 'Careful Execution & Review',
        detail: 'Completing each stage methodically with bite verification and maintenance guidance.',
      },
    ],
    faqs: [
      {
        question: 'How long does smile designing take?',
        answer: 'Timelines depend entirely on the procedures involved—from a couple of visits for whitening and bonding to several months if orthodontics is included.',
      },
      {
        question: 'Can smile designing be kept subtle and natural?',
        answer: 'Yes. Every plan is customised around how natural or bright you prefer your smile to look.',
      },
    ],
    relatedSlugs: ['cosmetic-dentistry', 'veneers', 'clear-aligners'],
  },
  {
    slug: 'dental-implants',
    name: 'Dental Implants',
    shortTitle: 'Dental Implants',
    category: 'Restorative & Implants',
    featured: true,
    summary:
      'Fixed tooth-replacement restorations designed to support chewing comfort, jaw stability, and a natural-looking crown.',
    intro:
      'Dental implants act as biocompatible replacements for missing tooth roots, supporting custom crowns or bridges without relying on adjacent healthy teeth for support.',
    image: CLINIC_MEDIA.treatmentSuite,
    imageAlt: 'Clinical suite for dental implant assessment and restorative care',
    benefits: [
      'Designed to feel stable during everyday speaking and chewing',
      'Replaces missing teeth without altering neighbouring healthy teeth',
      'Custom-matched final crown blends with surrounding dentition',
      'Planned individually around bone support and gum health',
    ],
    suitability:
      'Candidacy is determined following clinical examination, medical history review, and appropriate imaging to evaluate bone quality and healing factors.',
    procedureSteps: [
      {
        step: '01',
        title: 'Clinical Evaluation & Planning',
        detail: 'Assessing the missing tooth site, gum health, bite alignment, and diagnostic imaging.',
      },
      {
        step: '02',
        title: 'Implant Placement & Healing Phase',
        detail: 'Careful placement under local anaesthesia followed by a healing period to allow bone integration.',
      },
      {
        step: '03',
        title: 'Custom Crown Restoration',
        detail: 'Fitting a custom-fabricated crown calibrated to your bite and natural tooth shade.',
      },
    ],
    faqs: [
      {
        question: 'How long does the dental implant process take?',
        answer: 'Because bone integration requires healing time, implant restoration typically spans a few months; exact staging depends on your clinical assessment.',
      },
      {
        question: 'How do I care for a dental implant afterward?',
        answer: 'Implants require thorough daily brushing, interdental cleaning, and regular professional check-ups just like natural teeth.',
      },
    ],
    relatedSlugs: ['dental-crowns', 'dentures', 'surgical-dentistry'],
  },
  {
    slug: 'dental-crowns',
    name: 'Dental Crowns',
    shortTitle: 'Dental Crowns',
    category: 'Restorative & Implants',
    featured: false,
    summary:
      'Custom-fitted protective caps that reinforce weakened, cracked, or root-canal-treated teeth and restore natural contours.',
    intro:
      'A dental crown encases the visible portion of a compromised tooth to restore structural strength, protect against fracture, and rebuild natural shape and bite alignment.',
    image: CLINIC_MEDIA.clinicLounge,
    imageAlt: 'Serene dental consultation setting for restorative dental crowns',
    benefits: [
      'Reinforces teeth weakened by large fillings, fractures, or root canals',
      'Custom-shaded ceramic options replicate natural tooth translucency',
      'Restores comfortable chewing alignment',
      'Precision-fitted margins support easier gum maintenance',
    ],
    suitability:
      'Recommended when a tooth needs full-coverage reinforcement that a standard filling cannot reliably provide.',
    procedureSteps: [
      {
        step: '01',
        title: 'Tooth Preparation & Shade Selection',
        detail: 'Shaping the tooth carefully and matching crown colour to neighbouring teeth.',
      },
      {
        step: '02',
        title: 'Precision Impressions & Temporary Protection',
        detail: 'Recording accurate measurements for lab fabrication while protecting the tooth in the interim.',
      },
      {
        step: '03',
        title: 'Fit Check & Permanent Bonding',
        detail: 'Verifying fit, contact points, and bite comfort before securely cementing the crown.',
      },
    ],
    faqs: [
      {
        question: 'What crown materials are discussed during consultation?',
        answer: 'Material choices—such as tooth-coloured ceramic or zirconia—depend on tooth position, bite load, and aesthetic goals.',
      },
      {
        question: 'Can a crowned tooth still get decay?',
        answer: 'The margin where the crown meets natural tooth structure still requires daily brushing, flossing, and routine check-ups.',
      },
    ],
    relatedSlugs: ['root-canal-treatment', 'dental-implants', 'dental-fillings'],
  },
  {
    slug: 'braces',
    name: 'Braces',
    shortTitle: 'Braces',
    category: 'Orthodontics',
    featured: false,
    summary:
      'Structured orthodontic alignment using fixed brackets to address crowding, spacing, and bite alignment systematically.',
    intro:
      'Orthodontic braces provide predictable, continuous guidance to move teeth into healthier alignment—helping improve both bite function and smile balance for teens and adults.',
    image: CLINIC_MEDIA.orthodonticsAligners,
    imageAlt: 'Orthodontic consultation and alignment care at The Maison Dental',
    benefits: [
      'Effective across a wide range of alignment and bite concerns',
      'Continuous movement without relying on removing or remembering trays',
      'Can improve ease of brushing by resolving crowded areas',
      'Followed by retainers to help maintain alignment stability',
    ],
    suitability:
      'Suitable for adolescents and adults after confirming healthy gums and teeth through an orthodontic assessment.',
    procedureSteps: [
      {
        step: '01',
        title: 'Orthodontic Assessment & Records',
        detail: 'Evaluating tooth alignment, jaw bite relationships, and treatment goals.',
      },
      {
        step: '02',
        title: 'Placement & Scheduled Adjustments',
        detail: 'Fitting brackets comfortably and attending periodic reviews to guide gradual movement.',
      },
      {
        step: '03',
        title: 'Completion & Retention Phase',
        detail: 'Removing brackets once alignment goals are reached and fitting custom retainers.',
      },
    ],
    faqs: [
      {
        question: 'How long do braces typically take?',
        answer: 'Treatment duration varies with individual tooth and bite complexity; an estimated timeframe is shared after your orthodontic evaluation.',
      },
      {
        question: 'Are retainers needed after braces?',
        answer: 'Yes. Wearing retainers as instructed is essential to help keep teeth from gradually shifting back.',
      },
    ],
    relatedSlugs: ['clear-aligners', 'smile-designing', 'teeth-cleaning'],
  },
  {
    slug: 'clear-aligners',
    name: 'Clear Aligners',
    shortTitle: 'Clear Aligners',
    category: 'Orthodontics',
    featured: true,
    summary:
      'Discreet, removable transparent trays custom-planned to straighten teeth gradually with everyday flexibility.',
    intro:
      'Clear aligners offer a low-visibility orthodontic option for eligible patients. Each custom-made set of transparent trays applies gentle, staged forces to guide teeth progressively toward alignment.',
    image: CLINIC_MEDIA.orthodonticsAligners,
    imageAlt: 'Transparent clear aligner orthodontic trays resting on travertine stone',
    benefits: [
      'Nearly invisible during work, social occasions, and photography',
      'Removable for meals, brushing, and flossing',
      'Smooth tray edges designed for everyday comfort',
      'Structured review schedule to monitor progress closely',
    ],
    suitability:
      'Suitable for many mild-to-moderate crowding, spacing, and alignment concerns in patients committed to wearing trays consistently as directed.',
    procedureSteps: [
      {
        step: '01',
        title: 'Alignment Consultation',
        detail: 'Confirming whether clear aligners are clinically suited to your tooth and bite pattern.',
      },
      {
        step: '02',
        title: 'Custom Staged Tray Plan',
        detail: 'Reviewing your projected movement sequence and receiving progressive aligner sets.',
      },
      {
        step: '03',
        title: 'Progress Checks & Retainers',
        detail: 'Periodic in-clinic reviews followed by retention to maintain your final alignment.',
      },
    ],
    faqs: [
      {
        question: 'How many hours a day must clear aligners be worn?',
        answer: 'Aligners typically need to be worn for around 20 to 22 hours daily, removed only for eating, drinking anything other than plain water, and oral hygiene.',
      },
      {
        question: 'Can clear aligners treat every orthodontic case?',
        answer: 'Not every bite pattern is suited to aligners alone; an in-clinic evaluation confirms whether aligners or fixed braces are more predictable for you.',
      },
    ],
    relatedSlugs: ['braces', 'smile-designing', 'teeth-whitening'],
  },
  {
    slug: 'veneers',
    name: 'Veneers',
    shortTitle: 'Veneers',
    category: 'Cosmetic & Aesthetic',
    featured: false,
    summary:
      'Thin, custom-crafted shells bonded to front tooth surfaces to refine colour, contour, minor chips, or spacing.',
    intro:
      'Dental veneers are tailored restorations placed over the front surface of selected teeth to harmonise shape, size, and brightness while maintaining a lifelike enamel appearance.',
    image: CLINIC_MEDIA.cosmeticSmile,
    imageAlt: 'Balanced natural tooth contours representing custom dental veneers',
    benefits: [
      'Refines chipped edges, uneven tooth proportions, or persistent discolouration',
      'Custom shade and translucency matched to facial features',
      'Designed for smooth, natural-feeling front tooth contours',
      'Carefully evaluated for bite harmony before placement',
    ],
    suitability:
      'Considered for adults with healthy gums and sufficient enamel support after exploring conservative options such as whitening or orthodontics.',
    procedureSteps: [
      {
        step: '01',
        title: 'Aesthetic Evaluation & Planning',
        detail: 'Reviewing smile line, enamel condition, bite forces, and desired contour refinements.',
      },
      {
        step: '02',
        title: 'Conservative Preparation & Records',
        detail: 'Preparing tooth surfaces conservatively where required and selecting precise shade details.',
      },
      {
        step: '03',
        title: 'Try-In & Adhesive Bonding',
        detail: 'Checking appearance and bite fit carefully before bonding each veneer securely.',
      },
    ],
    faqs: [
      {
        question: 'Are veneers reversible?',
        answer: 'Because conventional veneers typically involve subtle enamel preparation, they are generally considered a long-term commitment rather than a reversible change.',
      },
      {
        question: 'How do I care for veneers?',
        answer: 'Maintain thorough brushing, flossing, and routine check-ups, and avoid biting hard non-food objects or ice.',
      },
    ],
    relatedSlugs: ['smile-designing', 'cosmetic-dentistry', 'teeth-whitening'],
  },
  {
    slug: 'wisdom-tooth-extraction',
    name: 'Wisdom Tooth Extraction',
    shortTitle: 'Wisdom Tooth Extraction',
    category: 'Oral Surgery',
    featured: false,
    summary:
      'Gentle evaluation and removal of impacted, painful, or hard-to-clean wisdom teeth with structured aftercare guidance.',
    intro:
      'Third molars (wisdom teeth) often erupt with limited space, leading to gum inflammation, pressure against neighbouring teeth, or decay. Careful assessment determines whether monitoring or extraction is advisable.',
    image: CLINIC_MEDIA.treatmentSuite,
    imageAlt: 'Calm clinical treatment suite for wisdom tooth evaluation and care',
    benefits: [
      'Addresses recurring gum tenderness, swelling, or decay around wisdom teeth',
      'Helps protect adjacent second molars from trapped plaque or pressure',
      'Performed under effective local anaesthesia for chairside comfort',
      'Detailed written and verbal recovery instructions provided',
    ],
    suitability:
      'Assessed clinically and radiographically when wisdom teeth cause discomfort, impaction, infection, or hygiene difficulties.',
    procedureSteps: [
      {
        step: '01',
        title: 'Clinical & Imaging Review',
        detail: 'Evaluating root position, gum condition, and proximity to surrounding structures.',
      },
      {
        step: '02',
        title: 'Anaesthesia & Gentle Removal',
        detail: 'Thorough numbing and methodical removal with minimal tissue disturbance.',
      },
      {
        step: '03',
        title: 'Recovery & Follow-Up Guidance',
        detail: 'Clear guidance on rest, soft foods, oral hygiene, and follow-up review where needed.',
      },
    ],
    faqs: [
      {
        question: 'Do all wisdom teeth need to be removed?',
        answer: 'No. Healthy, fully erupted wisdom teeth that can be cleaned properly and do not affect nearby teeth may only need routine monitoring.',
      },
      {
        question: 'What is recovery like after extraction?',
        answer: 'Mild swelling and tenderness over the first few days are normal; following post-operative instructions supports smooth healing.',
      },
    ],
    relatedSlugs: ['surgical-dentistry', 'general-dentistry', 'dental-check-ups'],
  },
  {
    slug: 'dentures',
    name: 'Dentures',
    shortTitle: 'Dentures',
    category: 'Restorative & Implants',
    featured: false,
    summary:
      'Custom-fitted complete or partial removable prostheses crafted to restore chewing function, speech clarity, and facial support.',
    intro:
      'Well-fitted dentures remain a practical, non-surgical pathway for replacing multiple missing teeth. Careful measurements and try-in stages help achieve balanced comfort and a natural appearance.',
    image: CLINIC_MEDIA.clinicLounge,
    imageAlt: 'Comfortable patient lounge for restorative denture consultations',
    benefits: [
      'Replaces multiple missing teeth without requiring surgery',
      'Custom tooth arrangement tailored for natural facial support',
      'Available in partial or complete configurations based on remaining teeth',
      'Adjustable over time as oral tissues naturally change',
    ],
    suitability:
      'Suitable for patients missing several or all teeth in an arch, or as a transitional option while planning implant-supported restorations.',
    procedureSteps: [
      {
        step: '01',
        title: 'Oral Assessment & Impressions',
        detail: 'Examining gum ridges and any remaining teeth, then capturing accurate impressions.',
      },
      {
        step: '02',
        title: 'Bite Registration & Try-In',
        detail: 'Checking tooth appearance, speech comfort, and bite alignment before final processing.',
      },
      {
        step: '03',
        title: 'Delivery & Adjustment Visits',
        detail: 'Fine-tuning fit and sharing daily denture cleaning and overnight care routines.',
      },
    ],
    faqs: [
      {
        question: 'How long does it take to get used to new dentures?',
        answer: 'An adaptation period of a few weeks is normal as cheeks and tongue adjust; minor follow-up refinements help relieve any pressure spots.',
      },
      {
        question: 'Should dentures be worn overnight?',
        answer: 'Removing dentures at night gives gum tissues healthy rest and allows thorough soaking and cleaning.',
      },
    ],
    relatedSlugs: ['dental-implants', 'dental-crowns', 'general-dentistry'],
  },
  {
    slug: 'surgical-dentistry',
    name: 'Surgical Dentistry',
    shortTitle: 'Surgical Dentistry',
    category: 'Oral Surgery',
    featured: false,
    summary:
      'Minor oral surgical procedures including complex extractions and pre-prosthetic care carried out with careful clinical protocols.',
    intro:
      'Surgical dentistry encompasses minor in-clinic procedures required when teeth are severely broken down, impacted, or when soft-tissue or bone preparation supports restorative treatment.',
    image: CLINIC_MEDIA.treatmentSuite,
    imageAlt: 'Hygienic dental suite prepared for minor oral surgical care',
    benefits: [
      'Thorough pre-procedure evaluation of medical history and imaging',
      'Focus on gentle tissue handling and patient comfort under local anaesthesia',
      'Coordinated transition to future tooth replacement where applicable',
      'Clear post-operative instructions and follow-up access',
    ],
    suitability:
      'Evaluated individually for impacted teeth, fractured roots, or minor oral surgical needs confirmed during consultation.',
    procedureSteps: [
      {
        step: '01',
        title: 'Pre-Surgical Assessment',
        detail: 'Reviewing systemic health, medications, and diagnostic imaging to plan safely.',
      },
      {
        step: '02',
        title: 'Controlled In-Clinic Procedure',
        detail: 'Performing the planned surgical step under local anaesthesia in a clean, composed setting.',
      },
      {
        step: '03',
        title: 'Healing Review',
        detail: 'Monitoring recovery and confirming tissue healing before any subsequent restorative care.',
      },
    ],
    faqs: [
      {
        question: 'Should I share my medications before a surgical dental visit?',
        answer: 'Yes—please inform your dentist about blood thinners, diabetes, blood pressure medicines, or allergies before any procedure.',
      },
      {
        question: 'Will I receive clear recovery guidelines?',
        answer: 'Yes. Every patient receives practical instructions on rest, diet, hygiene, and when to contact the clinic if needed.',
      },
    ],
    relatedSlugs: ['wisdom-tooth-extraction', 'dental-implants', 'dentures'],
  },
];

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return TREATMENTS.find((t) => t.slug === slug);
}

export function getFeaturedTreatments(): Treatment[] {
  return TREATMENTS.filter((t) => t.featured);
}
