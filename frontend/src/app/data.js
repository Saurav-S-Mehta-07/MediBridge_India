export const specialties = [
  {
    name: "Cardiac sciences",
    icon: "heart",
    description: "Explore information about heart-care services.",
  },
  {
    name: "Orthopaedics",
    icon: "bone",
    description: "Explore information about bone and joint care.",
  },
  {
    name: "Oncology",
    icon: "ribbon",
    description: "Explore information about cancer-care services.",
  },
  {
    name: "Fertility care",
    icon: "sparkles",
    description: "Explore information about fertility services.",
  },
  {
    name: "Ophthalmology",
    icon: "eye",
    description: "Explore information about eye-care services.",
  },
  {
    name: "Neurology",
    icon: "brain",
    description: "Explore information about neurological services.",
  },
];

export const hospitals = [
  {
    id: "nila",
    name: "Nila Medical Centre",
    city: "New Delhi",
    specialties: ["Cardiac sciences", "Orthopaedics"],
    image: "photo-1586773860418-d37222d8fce3",
    imageAlt: "Contemporary hospital building with landscaped grounds",
    description:
      "A fictional directory profile for exploring how provider information may be organized.",
  },
  {
    id: "aranya",
    name: "Aranya Institute of Care",
    city: "Bengaluru",
    specialties: ["Oncology", "Neurology"],
    image: "photo-1519494026892-80bbd2d6fd0d",
    imageAlt: "Bright, modern hospital interior with a reception area",
    description:
      "A fictional directory profile for exploring how provider information may be organized.",
  },
  {
    id: "serein",
    name: "Serein Health Pavilion",
    city: "Mumbai",
    specialties: ["Fertility care", "Ophthalmology"],
    image: "photo-1551076805-e1869033e561",
    imageAlt:
      "Healthcare professional reviewing information beside a stethoscope",
    description:
      "A fictional directory profile for exploring how provider information may be organized.",
  },
];

export const doctors = [
  {
    id: "anaya-rao",
    name: "Dr. Anaya Rao",
    specialty: "Cardiac sciences",
    hospital: "Nila Medical Centre",
    image: "photo-1559839734-2b71ea197ec2",
    imageAlt: "Portrait of a woman healthcare professional",
  },
  {
    id: "kabir-mehta",
    name: "Dr. Kabir Mehta",
    specialty: "Orthopaedics",
    hospital: "Nila Medical Centre",
    image: "photo-1622253692010-333f2da6031d",
    imageAlt: "Portrait of a man healthcare professional",
  },
  {
    id: "leela-menon",
    name: "Dr. Leela Menon",
    specialty: "Oncology",
    hospital: "Aranya Institute of Care",
    image: "photo-1594824476967-48c8b964273f",
    imageAlt: "Portrait of a woman healthcare professional",
  },
];

export const journey = [
  {
    number: "01",
    title: "Tell us what you need",
    text: "Share a treatment enquiry and your preferences in one place.",
  },
  {
    number: "02",
    title: "Explore your options",
    text: "Review directory information and, when available, provider responses.",
  },
  {
    number: "03",
    title: "Compare with clarity",
    text: "Understand what an estimate includes, excludes and still needs to confirm.",
  },
  {
    number: "04",
    title: "Plan the details",
    text: "Keep travel, appointments and coordination questions together.",
  },
];

export const publicPages = {
  "/about": {
    eyebrow: "Our purpose",
    title: "A clearer path through a complex journey.",
    intro:
      "MediBridge India is being designed to bring the practical parts of international care coordination into one considered experience.",
    paragraphs: [
      "A medical journey across borders can involve many conversations, documents and decisions. We want patients to have a clearer way to organize those moving parts.",
      "The platform concept brings discovery, enquiries, structured quotation comparison and travel coordination together while leaving clinical decisions with qualified professionals.",
    ],
    image: "photo-1576091160399-112ba8d25d1d",
    alt: "Healthcare professional in a clinical setting",
  },
  "/treatments": {
    eyebrow: "Explore specialties",
    title: "Start with the care you are exploring.",
    intro:
      "Browse specialty areas to find relevant directory information. A listing is a starting point for questions, not a recommendation of clinical suitability.",
    paragraphs: [
      "Specialty filters and treatment information are illustrative in this Phase 1 experience. Confirm services, clinicians and suitability directly with the provider and your own care team.",
    ],
  },
  "/how-it-works": {
    eyebrow: "The journey",
    title: "A little more order at every step.",
    intro:
      "MediBridge is designed to help patients bring discovery, questions and coordination into one place.",
    paragraphs: [
      "The experience is being built around clarity and patient choice. Providers remain responsible for their medical care and formal quotations; travel providers and authorities remain responsible for their services and decisions.",
    ],
  },
  "/travel": {
    eyebrow: "Travel coordination",
    title: "Plan the practical details, with room to breathe.",
    intro:
      "Keep the non-clinical parts of a medical journey in view, from arrival questions to accommodation and local transport.",
    paragraphs: [
      "Future travel support may help organize accommodation, airport pickup, transportation and interpreter requests. MediBridge does not issue visas or confirm bookings. For current visa requirements, consult official Indian government sources.",
    ],
  },
  "/ai-assistance": {
    eyebrow: "AI, thoughtfully applied",
    title: "Useful assistance. Clear boundaries.",
    intro:
      "The proposed AI assistant helps with platform information and administrative organization, not clinical decisions.",
    paragraphs: [
      "Planned capabilities include explaining the platform, organizing document metadata, clarifying quotation line items and summarizing patient-approved journey information.",
      "AI must not diagnose, prescribe, recommend treatment, verify provider credentials or invent prices. Any future AI-generated document summary will need patient review and professional verification.",
    ],
  },
  "/contact": {
    eyebrow: "Get in touch",
    title: "Start a conversation.",
    intro:
      "For this early product foundation, the contact route is a demonstration. No message is sent or stored.",
    paragraphs: [
      "When the service is connected, this page will support questions about discovery, coordination and the platform. Please do not enter personal health information into the current demo.",
    ],
  },
  "/faq": {
    eyebrow: "A few useful answers",
    title: "Good questions deserve clear answers.",
    intro: "A little context about what MediBridge is, and what it is not.",
    paragraphs: [],
  },
  "/privacy": {
    eyebrow: "Legal",
    title: "Privacy policy",
    intro:
      "This Phase 1 website is a frontend demonstration and does not provide user accounts, patient records, document uploads or persistent contact forms.",
    paragraphs: [
      "Do not submit real personal or health information. A production privacy notice, consent flow, retention policy and applicable legal review are required before collecting personal data. External image and font providers may receive routine browser requests when those assets load.",
    ],
  },
  "/terms": {
    eyebrow: "Legal",
    title: "Terms of use",
    intro:
      "This demonstration is provided to illustrate a proposed patient coordination platform.",
    paragraphs: [
      "Nothing on this site constitutes medical advice, a treatment recommendation, a provider endorsement, a formal quotation, a visa decision or a travel booking. Directory entries and portal activity are fictional demonstration content.",
    ],
  },
};
