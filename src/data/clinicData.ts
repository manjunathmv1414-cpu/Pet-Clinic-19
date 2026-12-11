export type ServiceCategory = 'All' | 'Preventive' | 'Medical & Surgical' | 'Wellness & Spa';

export interface VetService {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  priceRange: string;
  highlights: string[];
  illustrationId:
    | 'consultation'
    | 'vaccination'
    | 'surgery'
    | 'dental'
    | 'grooming'
    | 'nutrition'
    | 'diagnostics'
    | 'emergency'
    | 'preventive'
    | 'puppy';
  image?: string;
}

export interface VetDoctor {
  id: string;
  name: string;
  qualifications: string;
  specialization: string;
  experienceYears: number;
  bio: string;
  languages: string[];
  portrait: string;
  nextAvailable: string;
  availabilityDays: string[];
}

export interface FacilityItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  illustrationId: 'consult-room' | 'lab' | 'surgery-suite' | 'recovery' | 'grooming-spa' | 'lounge';
  equipment: string[];
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  author: string;
  excerpt: string;
  content: string[];
  keyTakeaways: string[];
  image: string;
  illustrationId: 'vaccine' | 'signs' | 'diet' | 'cat' | 'puppy' | 'checkup';
}

export interface TestimonialItem {
  id: string;
  ownerName: string;
  petDetails: string;
  rating: number;
  visitType: string;
  quote: string;
  outcome: string;
  dateLabel: string;
  avatarColor: string;
  petType: 'dog' | 'cat';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PetProfile {
  id: string;
  name: string;
  species: 'Dog' | 'Cat';
  breed: string;
  age: string;
  weightKg: number;
  microchipId: string;
  primaryVet: string;
  avatarBg: string;
  allergies: string;
  vaccinations: {
    id: string;
    name: string;
    administeredDate: string;
    dueDate: string;
    status: 'Up to Date' | 'Due Soon';
    vetName: string;
  }[];
  prescriptions: {
    id: string;
    medication: string;
    dosage: string;
    refillsLeft: number;
    prescribedBy: string;
    lastFilled: string;
    refillRequested?: boolean;
  }[];
  labResults: {
    id: string;
    panelName: string;
    date: string;
    summary: string;
    resultStatus: 'Normal' | 'Reviewed';
  }[];
  weightHistory: {
    date: string;
    weightKg: number;
    note: string;
  }[];
}

export interface BookedAppointment {
  id: string;
  confirmationCode: string;
  petId: string;
  petName: string;
  species: 'Dog' | 'Cat';
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  serviceId: string;
  serviceTitle: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  notes: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
}

export const CLINIC_INFO = {
  name: 'CloverPaws Veterinary Clinic',
  shortName: 'CloverPaws',
  tagline: 'Compassionate veterinary care, expert guidance, and complete wellness solutions for your beloved pets.',
  address: '420 Hawthorne Grove Ave, Portland, OR 97214',
  phone: '+1 (503) 555-0194',
  emergencyPhone: '+1 (503) 555-0199',
  whatsappNumber: '15035550194',
  whatsappDisplay: '+1 (503) 555-0194',
  email: 'care@cloverpawsvet.com',
  coordinates: { lat: 45.5122, lng: -122.6587 },
  hours: [
    { day: 'Monday – Friday', time: '8:00 AM – 8:00 PM' },
    { day: 'Saturday – Sunday', time: '9:00 AM – 6:00 PM' },
    { day: 'Urgent Pet Triage', time: '24/7 On-Call Support' },
  ],
};

export const HERO_IMAGE = '/src/assets/images/hero_happy_pets_1794994122148.jpg';
export const FACILITY_SUITE_IMAGE = '/src/assets/images/facility_clinic_suite_1794994123247.jpg';
export const WELLNESS_LOUNGE_IMAGE = '/src/assets/images/pet_wellness_care_1794994123658.jpg';

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'vets',
    title: 'Experienced Veterinary Professionals',
    description:
      'Board-certified clinicians and gentle fear-free technicians with decades of combined canine and feline clinical expertise.',
    metric: '18+ Years Clinical Practice',
    illustration: 'vets' as const,
  },
  {
    id: 'diagnostics',
    title: 'Advanced Diagnostic Facilities',
    description:
      'In-house digital radiology, high-resolution ultrasound, and 15-minute hematology panels for accurate same-visit answers.',
    metric: '15-Min Lab Turnaround',
    illustration: 'diagnostics' as const,
  },
  {
    id: 'compassion',
    title: 'Compassionate Pet Care',
    description:
      'Separate dog and cat waiting wings, pheromone-diffused suites, and unhurried appointments that keep pets calm and relaxed.',
    metric: 'Fear-Free Certified Suites',
    illustration: 'compassion' as const,
  },
  {
    id: 'personalized',
    title: 'Personalized Treatment Plans',
    description:
      'Tailored nutrition, preventive vaccination schedules, and digital care follow-ups designed around your pet’s life stage.',
    metric: '100% Digital Care Records',
    illustration: 'personalized' as const,
  },
];

export const VETERINARY_SERVICES: VetService[] = [
  {
    id: 'general-consultation',
    title: 'General Veterinary Consultation',
    category: 'Preventive',
    shortDescription: 'Comprehensive nose-to-tail physical exams, behavioral check-ins, and tailored medical guidance.',
    fullDescription:
      'Every consultation gives you 30 unhurried minutes with a senior veterinarian. We assess cardiovascular health, coat condition, joints, eyes, ears, and nutrition to catch subtle changes early.',
    duration: '30 mins',
    priceRange: '$65 – $85',
    highlights: ['Full physical examination', 'Weight & body condition scoring', 'Written digital care summary'],
    illustrationId: 'consultation',
    image: HERO_IMAGE,
  },
  {
    id: 'pet-vaccination',
    title: 'Pet Vaccination',
    category: 'Preventive',
    shortDescription: 'Evidence-based core and lifestyle immunization schedules with automated digital reminders.',
    fullDescription:
      'We customize immunization protocols—Rabies, DHPP, Bordetella, Leptospirosis, and FVRCP—based on your pet’s age, travel habits, and local exposure risks without over-vaccinating.',
    duration: '20 mins',
    priceRange: '$35 – $95',
    highlights: ['Personalized titer & vaccine plans', 'Gentle low-volume injections', 'Instant portal certificate'],
    illustrationId: 'vaccination',
  },
  {
    id: 'pet-surgery',
    title: 'Pet Surgery',
    category: 'Medical & Surgical',
    shortDescription: 'Soft-tissue, orthopedic, spay/neuter, and minimally invasive procedures with continuous monitoring.',
    fullDescription:
      'Our positive-pressure surgical suite pairs board-certified surgeons with multiparameter anesthesia monitoring, heated recovery beds, and dedicated nurse supervision.',
    duration: '60 – 180 mins',
    priceRange: '$280 – $1,200',
    highlights: ['Pre-anesthetic blood screening', 'Dedicated pain-management protocol', 'Same-day discharge updates'],
    illustrationId: 'surgery',
    image: FACILITY_SUITE_IMAGE,
  },
  {
    id: 'pet-dental-care',
    title: 'Pet Dental Care',
    category: 'Medical & Surgical',
    shortDescription: 'Ultrasonic scaling, polishing, full-mouth digital dental X-rays, and gentle periodontal care.',
    fullDescription:
      'Over 70% of pets show dental disease by age three. We perform complete oral radiographs under safe monitored anesthesia to treat tartar, gum inflammation, and hidden root issues.',
    duration: '45 – 90 mins',
    priceRange: '$220 – $480',
    highlights: ['Digital dental radiography', 'Ultrasonic plaque & tartar removal', 'At-home brushing kit'],
    illustrationId: 'dental',
  },
  {
    id: 'pet-grooming',
    title: 'Pet Grooming',
    category: 'Wellness & Spa',
    shortDescription: 'Vet-supervised soothing baths, breed styling, nail trims, and medicated dermatology soaks.',
    fullDescription:
      'Our calm grooming studio uses hypoallergenic botanical shampoos, quiet low-heat dryers, and gentle handling ideal for anxious pets, seniors, and sensitive skin.',
    duration: '60 – 90 mins',
    priceRange: '$55 – $125',
    highlights: ['Hypoallergenic skin-safe shampoos', 'Sanitary & paw-pad trim', 'Ear cleaning & nail buffing'],
    illustrationId: 'grooming',
    image: WELLNESS_LOUNGE_IMAGE,
  },
  {
    id: 'pet-nutrition',
    title: 'Pet Nutrition & Wellness',
    category: 'Wellness & Spa',
    shortDescription: 'Custom caloric plans, therapeutic diets for allergies or kidney care, and healthy weight coaching.',
    fullDescription:
      'Whether managing food sensitivities, puppy growth, or senior joint support, our clinicians calculate exact macro targets and evaluate commercial or home-cooked diets.',
    duration: '30 mins',
    priceRange: '$60 – $90',
    highlights: ['Custom portion & calorie plan', 'Allergy elimination guidance', 'Monthly weight check-ins'],
    illustrationId: 'nutrition',
  },
  {
    id: 'diagnostic-services',
    title: 'Diagnostic Services',
    category: 'Medical & Surgical',
    shortDescription: 'Rapid in-house blood chemistry, digital X-ray, echocardiography, and abdominal ultrasound.',
    fullDescription:
      'Fast, accurate answers reduce stress for you and your pet. Our on-site laboratory delivers complete blood counts, urinalysis, and imaging interpretations during your visit.',
    duration: '30 – 45 mins',
    priceRange: '$95 – $340',
    highlights: ['Low-dose digital radiography', '15-minute CBC & organ panels', 'Board-certified radiologist review'],
    illustrationId: 'diagnostics',
    image: FACILITY_SUITE_IMAGE,
  },
  {
    id: 'emergency-care',
    title: 'Emergency Veterinary Care',
    category: 'Medical & Surgical',
    shortDescription: 'Rapid triage, oxygen therapy, toxin stabilization, and urgent wound repair when minutes matter.',
    fullDescription:
      'Open late daily with 24/7 on-call triage guidance. Our urgent care bay stays stocked with IV fluids, oxygen cages, and point-of-care diagnostics for sudden illnesses or injuries.',
    duration: 'Immediate Triage',
    priceRange: '$120 Exam + Care',
    highlights: ['Priority walk-in triage bay', 'IV fluid & oxygen stabilization', 'Direct surgical team standby'],
    illustrationId: 'emergency',
  },
  {
    id: 'preventive-healthcare',
    title: 'Preventive Healthcare',
    category: 'Preventive',
    shortDescription: 'Bi-annual senior screenings, parasite protection, heartworm testing, and microchipping.',
    fullDescription:
      'Proactive care adds healthy years to your pet’s life. We bundle parasite prevention, early organ screening, and mobility checks tailored to indoor and outdoor lifestyles.',
    duration: '30 mins',
    priceRange: '$75 – $165',
    highlights: ['Year-round flea, tick & heartworm', 'Senior arthritis & kidney checks', 'ISO microchip registration'],
    illustrationId: 'preventive',
  },
  {
    id: 'puppy-kitten-care',
    title: 'Puppy & Kitten Care',
    category: 'Preventive',
    shortDescription: 'First-year milestone visits, socialization coaching, nutrition guidance, and starter vaccines.',
    fullDescription:
      'Start life on the right paw. Our gentle starter series includes positive treat-based handling, deworming, socialization tips, and spay/neuter timing advice.',
    duration: '40 mins',
    priceRange: '$70 – $110',
    highlights: ['Positive treat-based handling', 'House-training & behavior guide', 'Complete first-year roadmap'],
    illustrationId: 'puppy',
    image: WELLNESS_LOUNGE_IMAGE,
  },
];

export const VETERINARY_DOCTORS: VetDoctor[] = [
  {
    id: 'dr-sarah-jenkins',
    name: 'Dr. Sarah Jenkins',
    qualifications: 'DVM, Fear-Free Certified',
    specialization: 'Chief Veterinarian · Internal Medicine & Preventive Care',
    experienceYears: 14,
    bio: 'Dr. Jenkins founded CloverPaws to blend thorough evidence-based internal medicine with calm, low-stress visits for anxious dogs and senior companions.',
    languages: ['English', 'Spanish'],
    portrait: '/src/assets/images/doctor_portrait_maya_1794994119644.jpg',
    nextAvailable: 'Today, 2:30 PM',
    availabilityDays: ['Mon', 'Tue', 'Thu', 'Fri'],
  },
  {
    id: 'dr-michael-foster',
    name: 'Dr. Michael Foster',
    qualifications: 'DVM, DACVS (Small Animal)',
    specialization: 'Lead Veterinary Surgeon · Soft Tissue & Orthopedics',
    experienceYears: 16,
    bio: 'Board-certified veterinary surgeon specializing in minimally invasive soft-tissue procedures, ligament repair, and multimodal pain-free surgical recovery.',
    languages: ['English'],
    portrait: '/src/assets/images/doctor_portrait_marcus_1794994120997.jpg',
    nextAvailable: 'Tomorrow, 10:00 AM',
    availabilityDays: ['Mon', 'Wed', 'Thu', 'Sat'],
  },
  {
    id: 'dr-elena-vance',
    name: 'Dr. Elena Vance',
    qualifications: 'DVM, Cert. Veterinary Dentistry',
    specialization: 'Feline Medicine, Dentistry & Puppy/Kitten Wellness',
    experienceYears: 9,
    bio: 'Known for her calm feline whisperer touch, Dr. Vance leads our cat-friendly wing, digital dental radiography program, and first-year puppy and kitten wellness clinics.',
    languages: ['English', 'French'],
    portrait: '/src/assets/images/doctor_portrait_elena_1794994121310.jpg',
    nextAvailable: 'Today, 4:15 PM',
    availabilityDays: ['Tue', 'Wed', 'Fri', 'Sun'],
  },
];

export const CLINIC_FACILITIES: FacilityItem[] = [
  {
    id: 'consultation-rooms',
    title: 'Consultation Rooms',
    subtitle: 'Species-Specific Acoustic Suites',
    description:
      'Separate canine and feline exam suites outfitted with warm non-slip mats, pheromone diffusers, and natural daylight.',
    image: HERO_IMAGE,
    illustrationId: 'consult-room',
    equipment: ['Feliway & Adaptil diffusers', 'Low-height hydraulic exam tables', 'Digital otoscopes'],
  },
  {
    id: 'diagnostic-lab',
    title: 'Diagnostic Laboratory',
    subtitle: '15-Minute In-House Testing',
    description:
      'On-site hematology, blood chemistry, urinalysis, and digital radiography deliver rapid answers during a single appointment.',
    image: FACILITY_SUITE_IMAGE,
    illustrationId: 'lab',
    equipment: ['IDEXX Catalyst chemistry analyzer', 'Low-dose digital DR X-ray', 'Doppler ultrasound'],
  },
  {
    id: 'surgical-facilities',
    title: 'Surgical Facilities',
    subtitle: 'Positive-Pressure Sterile Theater',
    description:
      'Hospital-grade sterile operating theater featuring precision anesthesia ventilators, ECG, capnography, and heated tables.',
    image: FACILITY_SUITE_IMAGE,
    illustrationId: 'surgery-suite',
    equipment: ['Sevoflurane anesthesia station', 'Multiparameter vital monitors', 'Ultrasonic dental suite'],
  },
  {
    id: 'recovery-area',
    title: 'Pet Recovery Area',
    subtitle: 'Quiet Monitored Comfort Ward',
    description:
      'Temperature-regulated glass-front suites within direct nurse sightline, soft orthopedic bedding, and soothing ambient acoustics.',
    image: WELLNESS_LOUNGE_IMAGE,
    illustrationId: 'recovery',
    equipment: ['Bair Hugger warming blankets', 'Oxygen therapy chambers', '1-to-1 nurse observation'],
  },
  {
    id: 'grooming-facilities',
    title: 'Grooming Facilities',
    subtitle: 'Vet-Supervised Hydro-Spa',
    description:
      'Walk-in hydro-massage tubs, ultra-quiet dryers, and dermatologist-approved botanical washes tailored for sensitive coats.',
    image: WELLNESS_LOUNGE_IMAGE,
    illustrationId: 'grooming-spa',
    equipment: ['Micro-bubble hydro bath', 'Low-decibel warm dryers', 'Sanitized stainless tables'],
  },
  {
    id: 'waiting-lounge',
    title: 'Waiting Lounge',
    subtitle: 'Sunlit Coffee & Pet Nook',
    description:
      'Airy botanical lounge with distinct dog and elevated cat carrier zones, fresh treat bar, and calm indoor garden views.',
    image: HERO_IMAGE,
    illustrationId: 'lounge',
    equipment: ['Elevated feline carrier shelves', 'Complimentary herbal tea bar', 'Direct exam-room check-in'],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Book Your Appointment',
    description: 'Select your service, preferred veterinarian, and convenient time slot online in under 60 seconds.',
  },
  {
    step: '02',
    title: 'Visit Our Clinic',
    description: 'Arrive to a calm, separate dog or cat welcome lounge with zero rushed waiting rooms.',
  },
  {
    step: '03',
    title: 'Get Expert Consultation',
    description: 'Receive a thorough physical exam, clear on-site diagnostics, and answers to every question.',
  },
  {
    step: '04',
    title: 'Follow Your Pet’s Care Plan',
    description: 'Access digital vaccination records, lab notes, and medication reminders anytime in your Patient Portal.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'essential-vaccinations',
    title: 'Essential Vaccinations for Dogs and Cats',
    category: 'Preventive Care',
    readTime: '5 min read',
    publishedDate: 'Nov 10, 2026',
    author: 'Dr. Sarah Jenkins, DVM',
    excerpt: 'Understand core vs. lifestyle vaccines and how tailored booster intervals protect your companion safely.',
    image: HERO_IMAGE,
    illustrationId: 'vaccine',
    keyTakeaways: [
      'Core vaccines (Rabies, DHPP for dogs; FVRCP & Rabies for cats) protect against life-threatening illnesses.',
      'Lifestyle vaccines like Bordetella or Leptospirosis depend on parks, boarding, and local wildlife exposure.',
      'Puppies and kittens require spaced boosters every 3–4 weeks until 16 weeks of age.',
    ],
    content: [
      'Vaccinations train your pet’s immune system to recognize and neutralize serious infectious diseases before they cause harm. Rather than taking a one-size-fits-all approach, modern veterinary medicine distinguishes between core immunizations needed by every companion and lifestyle vaccines tailored to your routine.',
      'For dogs, core protection includes Rabies and DHPP (Distemper, Hepatitis, Parvovirus, and Parainfluenza). Dogs who visit daycare, grooming salons, or forest trails also benefit from Bordetella and Leptospirosis coverage.',
      'For indoor and outdoor cats alike, FVRCP and Rabies remain essential due to airborne viruses and state regulations. During your annual wellness visit at CloverPaws, we review your pet’s lifestyle and update your digital Patient Portal with exact due dates.',
    ],
  },
  {
    id: 'signs-pet-needs-vet',
    title: 'Common Signs Your Pet Needs a Veterinarian',
    category: 'Health Alerts',
    readTime: '4 min read',
    publishedDate: 'Nov 04, 2026',
    author: 'Dr. Michael Foster, DVM, DACVS',
    excerpt: 'Pets instinctively mask discomfort. Learn the subtle behavioral and appetite clues that warrant a timely checkup.',
    image: FACILITY_SUITE_IMAGE,
    illustrationId: 'signs',
    keyTakeaways: [
      'Changes in water intake, sudden hiding, or skipping two consecutive meals are early warning signals.',
      'Persistent ear scratching, bad breath, or stiffness after naps often indicate treatable pain or infection.',
      'Labored breathing, repeated vomiting, or pale gums require immediate urgent veterinary evaluation.',
    ],
    content: [
      'Both dogs and cats are wired to hide vulnerability, which means small shifts in daily habits often appear weeks before obvious physical symptoms. Knowing your pet’s normal baseline—energy level, water bowl refill rate, and posture—is your strongest tool.',
      'Watch closely for subtle clues: hesitating before jumping onto the sofa, chewing on one side of the mouth, sudden vocalization when picked up, or drinking noticeably more water than usual.',
      'Whenever something feels slightly off, trust your instincts. Early diagnostics at CloverPaws often allow gentle medical management before a minor issue becomes an emergency.',
    ],
  },
  {
    id: 'healthy-diet-tips-dogs',
    title: 'Healthy Diet Tips for Dogs',
    category: 'Nutrition',
    readTime: '6 min read',
    publishedDate: 'Oct 28, 2026',
    author: 'Dr. Sarah Jenkins, DVM',
    excerpt: 'Decode pet food labels, portion sizes, and omega-rich toppers to support energy, coat shine, and joint longevity.',
    image: WELLNESS_LOUNGE_IMAGE,
    illustrationId: 'diet',
    keyTakeaways: [
      'Look for an AAFCO nutritional adequacy statement tailored to your dog’s specific life stage.',
      'Keep treats under 10% of daily caloric intake to maintain a lean, joint-protective waist.',
      'Always transition between diets gradually over 7–10 days to protect digestive balance.',
    ],
    content: [
      'Optimal canine nutrition fuels everything from immune resilience to healthy skin and mobility. Maintaining an ideal body condition score can extend a dog’s active lifespan by nearly two years.',
      'Start by measuring meals with a standard scoop or kitchen scale rather than eyeballing portions, and inspect ingredient panels for complete protein sources and balanced omega-3 fatty acids.',
      'Avoid toxic human foods including grapes, raisins, xylitol-sweetened peanut butter, onions, and macadamia nuts. Our nutrition team builds custom meal plans during wellness checkups.',
    ],
  },
  {
    id: 'maintain-cats-health',
    title: 'How to Maintain Your Cat’s Health',
    category: 'Feline Care',
    readTime: '5 min read',
    publishedDate: 'Oct 19, 2026',
    author: 'Dr. Elena Vance, DVM',
    excerpt: 'Hydration strategies, litter box insights, and stress-free enrichment tips to keep indoor cats thriving.',
    image: HERO_IMAGE,
    illustrationId: 'cat',
    keyTakeaways: [
      'Running water fountains and wet food boost daily hydration and protect feline urinary and kidney health.',
      'Provide one litter box per cat plus one extra in quiet, easily accessible spots.',
      'Annual bloodwork after age seven detects early kidney or thyroid changes while easily manageable.',
    ],
    content: [
      'Cats thrive on predictable territory, vertical climbing perches, and gentle hydration. Because domestic cats evolved from desert ancestors, many do not drink enough from still water bowls alone.',
      'Incorporating moisture-rich wet food and stainless-steel water fountains positioned away from litter boxes dramatically supports urinary tract wellness. Daily 10-minute wand-toy play sessions before dinner mimic natural hunting rhythms and prevent indoor boredom.',
      'Our feline-only exam suites eliminate dog scents and loud noises so your cat can enjoy calm annual checkups.',
    ],
  },
  {
    id: 'puppy-care-guide',
    title: 'Puppy Care: A Beginner’s Guide',
    category: 'Puppies & Kittens',
    readTime: '7 min read',
    publishedDate: 'Oct 11, 2026',
    author: 'Dr. Elena Vance, DVM',
    excerpt: 'Everything new puppy parents need in the first 16 weeks: sleep routines, safe socialization, and vet milestones.',
    image: WELLNESS_LOUNGE_IMAGE,
    illustrationId: 'puppy',
    keyTakeaways: [
      'Schedule your puppy’s first wellness check within 72 hours of bringing them home.',
      'Pair gentle paw, ear, and mouth touches with tiny soft treats to build lifelong vet confidence.',
      'Safe socialization means positive, calm exposure to new sounds and surfaces before 14 weeks.',
    ],
    content: [
      'Bringing home a puppy is exciting and full of learning curves. Establishing consistent potty breaks, cozy crate rest periods, and short positive training games helps your puppy feel secure immediately.',
      'During your starter visits at CloverPaws, we introduce peanut-butter lick mats and unhurried belly rubs so your puppy associates clinic visits with fun rather than fear.',
      'We will map out parasite prevention, microchipping, nutrition transitions, and safe puppy playdates right in your digital portal.',
    ],
  },
  {
    id: 'regular-pet-checkups',
    title: 'Importance of Regular Pet Checkups',
    category: 'Wellness',
    readTime: '4 min read',
    publishedDate: 'Oct 02, 2026',
    author: 'Dr. Michael Foster, DVM, DACVS',
    excerpt: 'Why routine physical exams and baseline blood panels save pets from silent dental, heart, and metabolic conditions.',
    image: FACILITY_SUITE_IMAGE,
    illustrationId: 'checkup',
    keyTakeaways: [
      'One human year equals roughly 5–7 pet years, making annual or semi-annual exams vital.',
      'Baseline bloodwork reveals healthy normal values unique to your pet before illness occurs.',
      'Preventive checkups consistently reduce lifetime emergency care costs and discomfort.',
    ],
    content: [
      'Even when a dog or cat bounds to the door with boundless enthusiasm, routine physical examinations uncover heart murmurs, ear infections, gum disease, and joint stiffness long before pain becomes visible at home.',
      'For adult pets ages 1–6, an annual wellness visit keeps vaccines, dental checks, and baseline labs current. For seniors aged 7+, twice-yearly visits help us preserve mobility and comfort.',
      'Every CloverPaws exam generates clear takeaways and trends inside your Patient Portal so you can track weight and wellness year over year.',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    ownerName: 'Hannah Mitchell',
    petDetails: 'Barnaby · Golden Retriever (4 yrs)',
    rating: 5,
    visitType: 'Dental Care & Wellness',
    quote:
      'Barnaby used to tremble walking into any clinic. Dr. Jenkins sat on the floor with warm treats for five minutes before even lifting her stethoscope. His dental recovery was effortless and we had updates in the portal the same afternoon.',
    outcome: 'Calm exam experience & spotless dental recovery',
    dateLabel: 'Google Verified Review · 2 weeks ago',
    avatarColor: '#E8F5EF',
    petType: 'dog',
  },
  {
    id: 'rev-2',
    ownerName: 'David & Priya Nair',
    petDetails: 'Mochi · Ginger Tabby (2 yrs)',
    rating: 5,
    visitType: 'Feline Consultation & Diagnostics',
    quote:
      'Having a separate cat-only waiting wing and Dr. Vance’s gentle approach completely transformed vet days for Mochi. When she had a stomach upset, in-house bloodwork gave us clear answers in 15 minutes instead of days of worry.',
    outcome: '15-minute diagnosis & full recovery within 48 hours',
    dateLabel: 'Google Verified Review · 1 month ago',
    avatarColor: '#FFE5D6',
    petType: 'cat',
  },
  {
    id: 'rev-3',
    ownerName: 'Carlos Mendez',
    petDetails: 'Scout · Australian Shepherd (6 yrs)',
    rating: 5,
    visitType: 'Orthopedic Surgery',
    quote:
      'After Scout tore his cruciate ligament at the park, Dr. Foster walked us through every step of surgical repair and rehab with total clarity. Six months later, Scout is back on forest trails pain-free.',
    outcome: 'Full trail mobility restored in 12 weeks',
    dateLabel: 'Google Verified Review · 2 months ago',
    avatarColor: '#FFF3D1',
    petType: 'dog',
  },
  {
    id: 'rev-4',
    ownerName: 'Claire Beaumont',
    petDetails: 'Olive · Miniature Poodle (5 yrs)',
    rating: 5,
    visitType: 'Grooming & Allergy Nutrition',
    quote:
      'Olive’s chronic paw allergies vanished within a month after our nutrition consult and medicated hydro-spa baths. The online booking and prescription refill portal saves us so much time.',
    outcome: 'Skin irritation cleared & itch-free coat restored',
    dateLabel: 'Google Verified Review · 3 months ago',
    avatarColor: '#E8F5EF',
    petType: 'dog',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What should I bring to my pet’s first appointment?',
    answer:
      'Please bring any prior vaccination certificates, current medications or supplement labels, and a fresh stool sample if possible. Dogs should arrive on a secure 6-foot leash and cats in a hard-sided carrier lined with a familiar towel.',
  },
  {
    id: 'faq-2',
    question: 'Do you accept walk-ins for urgent or emergency pet care?',
    answer:
      'Yes. We reserve daily urgent triage slots and remain open until 8:00 PM on weekdays and 6:00 PM on weekends, with 24/7 on-call veterinary triage advice. Call or WhatsApp us on your way so our surgical and nursing bay can prepare immediately.',
  },
  {
    id: 'faq-3',
    question: 'How does the CloverPaws Patient Portal work?',
    answer:
      'Every appointment booked online syncs directly with your Patient Portal. You can view upcoming visits, download vaccination certificates for boarding, read lab summaries, request prescription refills, and log weight updates anytime.',
  },
  {
    id: 'faq-4',
    question: 'How do you keep anxious dogs and cats calm during exams?',
    answer:
      'Our clinic features separate canine and feline entrances, acoustic soundproofing, calming pheromone diffusers, warm non-slip mats, and Fear-Free certified clinicians who never rush physical examinations.',
  },
  {
    id: 'faq-5',
    question: 'Do you work with pet insurance plans?',
    answer:
      'Yes! We provide itemized digital invoices and complete SOAP medical notes immediately after checkout so you can submit claims effortlessly to Trupanion, Lemonade, Healthy Paws, Nationwide, Embrace, and all major providers.',
  },
  {
    id: 'faq-6',
    question: 'How early should puppies and kittens start their vaccinations?',
    answer:
      'Starter wellness visits typically begin between 6 and 8 weeks of age, with gentle booster visits every 3 to 4 weeks until 16 weeks old, ensuring strong immunity before dog parks or boarding.',
  },
];

export const INITIAL_PORTAL_PETS: PetProfile[] = [
  {
    id: 'pet-barnaby',
    name: 'Barnaby',
    species: 'Dog',
    breed: 'Golden Retriever',
    age: '4 yrs 2 mos',
    weightKg: 31.4,
    microchipId: '985-1120-4829-104',
    primaryVet: 'Dr. Sarah Jenkins, DVM',
    avatarBg: '#FFF3D1',
    allergies: 'Mild poultry sensitivity',
    vaccinations: [
      {
        id: 'vac-1',
        name: 'Rabies (3-Year)',
        administeredDate: '2025-04-12',
        dueDate: '2028-04-12',
        status: 'Up to Date',
        vetName: 'Dr. Sarah Jenkins',
      },
      {
        id: 'vac-2',
        name: 'DHPP Core Booster',
        administeredDate: '2025-11-19',
        dueDate: '2026-11-19',
        status: 'Up to Date',
        vetName: 'Dr. Sarah Jenkins',
      },
      {
        id: 'vac-3',
        name: 'Bordetella (Kennel Cough)',
        administeredDate: '2025-12-05',
        dueDate: '2026-12-05',
        status: 'Due Soon',
        vetName: 'Dr. Elena Vance',
      },
    ],
    prescriptions: [
      {
        id: 'rx-1',
        medication: 'Simparica Trio Chewables (44–88 lbs)',
        dosage: '1 tablet monthly with meal',
        refillsLeft: 3,
        prescribedBy: 'Dr. Sarah Jenkins',
        lastFilled: '2026-10-18',
      },
      {
        id: 'rx-2',
        medication: 'Dasuquin Joint Support Soft Chews',
        dosage: '2 chews daily',
        refillsLeft: 2,
        prescribedBy: 'Dr. Michael Foster',
        lastFilled: '2026-09-29',
      },
    ],
    labResults: [
      {
        id: 'lab-1',
        panelName: 'Annual Comprehensive Wellness Blood & Heartworm Panel',
        date: '2026-10-18',
        summary: 'CBC, liver enzymes, kidney BUN/creatinine, and electrolytes all within healthy adult canine ranges. Heartworm antigen negative.',
        resultStatus: 'Normal',
      },
      {
        id: 'lab-2',
        panelName: 'Full-Mouth Digital Dental Radiographs',
        date: '2026-06-14',
        summary: 'Grade 1 tartar cleared via ultrasonic scaling; zero root pathology or extractions required.',
        resultStatus: 'Reviewed',
      },
    ],
    weightHistory: [
      { date: '2026-04-10', weightKg: 32.1, note: 'Spring checkup — started salmon weight formula' },
      { date: '2026-07-22', weightKg: 31.7, note: 'Great trail stamina, BCS 5/9' },
      { date: '2026-10-18', weightKg: 31.4, note: 'Ideal adult target weight maintained' },
    ],
  },
  {
    id: 'pet-mochi',
    name: 'Mochi',
    species: 'Cat',
    breed: 'Ginger Domestic Shorthair',
    age: '2 yrs 6 mos',
    weightKg: 4.3,
    microchipId: '985-1120-9173-552',
    primaryVet: 'Dr. Elena Vance, DVM',
    avatarBg: '#FFE5D6',
    allergies: 'None recorded',
    vaccinations: [
      {
        id: 'vac-4',
        name: 'FVRCP Feline Core',
        administeredDate: '2026-02-14',
        dueDate: '2027-02-14',
        status: 'Up to Date',
        vetName: 'Dr. Elena Vance',
      },
      {
        id: 'vac-5',
        name: 'Rabies PureVax (1-Year)',
        administeredDate: '2026-02-14',
        dueDate: '2027-02-14',
        status: 'Up to Date',
        vetName: 'Dr. Elena Vance',
      },
    ],
    prescriptions: [
      {
        id: 'rx-3',
        medication: 'Revolution Plus Topical (5.6–11 lbs)',
        dosage: '1 tube applied between shoulder blades monthly',
        refillsLeft: 4,
        prescribedBy: 'Dr. Elena Vance',
        lastFilled: '2026-11-01',
      },
    ],
    labResults: [
      {
        id: 'lab-3',
        panelName: 'Feline Baseline Chemistry & Urinalysis',
        date: '2026-08-05',
        summary: 'Excellent hydration markers, healthy SDMA renal screen, normal thyroid T4.',
        resultStatus: 'Normal',
      },
    ],
    weightHistory: [
      { date: '2026-02-14', weightKg: 4.1, note: 'Annual feline wellness exam' },
      { date: '2026-08-05', weightKg: 4.3, note: 'Healthy lean coat & bright energy' },
    ],
  },
];

export const INITIAL_APPOINTMENTS: BookedAppointment[] = [
  {
    id: 'apt-101',
    confirmationCode: 'CP-8492',
    petId: 'pet-barnaby',
    petName: 'Barnaby',
    species: 'Dog',
    ownerName: 'Alex Morgan',
    ownerEmail: 'alex.morgan@example.com',
    ownerPhone: '(503) 555-0142',
    serviceId: 'pet-vaccination',
    serviceTitle: 'Pet Vaccination',
    doctorId: 'dr-sarah-jenkins',
    doctorName: 'Dr. Sarah Jenkins',
    date: '2026-11-24',
    time: '10:30 AM',
    notes: 'Annual Bordetella booster before holiday boarding.',
    status: 'Confirmed',
  },
  {
    id: 'apt-102',
    confirmationCode: 'CP-7315',
    petId: 'pet-mochi',
    petName: 'Mochi',
    species: 'Cat',
    ownerName: 'Alex Morgan',
    ownerEmail: 'alex.morgan@example.com',
    ownerPhone: '(503) 555-0142',
    serviceId: 'general-consultation',
    serviceTitle: 'General Veterinary Consultation',
    doctorId: 'dr-elena-vance',
    doctorName: 'Dr. Elena Vance',
    date: '2026-12-03',
    time: '02:00 PM',
    notes: 'Routine dental & coat wellness check in feline wing.',
    status: 'Confirmed',
  },
];
