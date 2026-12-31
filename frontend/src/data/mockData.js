export const hospitals = [
  {
    id: "nila",
    name: "Nila Medical Centre",
    city: "New Delhi",
    specialties: ["Cardiology", "Orthopaedics"],
    image: "/images/hospital-exterior.jpg",
    description:
      "A demonstration multi-speciality hospital profile with coordinated inpatient and outpatient services.",
    facilities: [
      "Private rooms",
      "Diagnostic imaging",
      "24-hour care",
      "International patient desk",
    ],
    doctors: ["Dr. A. Sharma", "Dr. M. Kapoor", "Dr. R. Verma"],
  },
  {
    id: "aranya",
    name: "Aranya Institute of Care",
    city: "Bengaluru",
    specialties: ["Oncology", "Neurology"],
    image: "/images/hospital-interior.jpg",
    description:
      "A demonstration institute profile focused on multidisciplinary specialty care.",
    facilities: [
      "Cancer care unit",
      "Rehabilitation",
      "Advanced diagnostics",
      "Family waiting areas",
    ],
    doctors: ["Dr. N. Iyer", "Dr. S. Nair", "Dr. P. Bose"],
  },
  {
    id: "serein",
    name: "Serein Health Pavilion",
    city: "Mumbai",
    specialties: ["Cosmetic Surgery", "Cardiology"],
    image: "/images/care-team.jpg",
    description:
      "A demonstration private hospital profile with an emphasis on coordinated patient pathways.",
    facilities: [
      "Day surgery",
      "Modern wards",
      "Physiotherapy",
      "Patient support",
    ],
    doctors: ["Dr. K. Mehta", "Dr. T. Joshi", "Dr. L. Fernandes"],
  },
  {
    id: "udaya",
    name: "Udaya Advanced Medical City",
    city: "Chennai",
    specialties: ["Organ Transplantation", "Orthopaedics"],
    image: "/images/consultation-room.jpg",
    description:
      "A demonstration tertiary-care profile for complex and multidisciplinary treatment enquiries.",
    facilities: [
      "Critical care",
      "Speciality theatres",
      "Research library",
      "Accommodation desk",
    ],
    doctors: ["Dr. V. Raman", "Dr. H. Singh", "Dr. D. Rao"],
  },
];

export const treatments = [
  {
    id: "cardiology",
    name: "Cardiology",
    specialty: "Cardiology",
    cost: "Illustrative range: USD 6,000–12,000",
    description:
      "Explore cardiac assessment and treatment pathways, from specialist consultation to diagnostic planning.",
    journey: [
      "Clinical record review",
      "Specialist consultation",
      "Provider assessment",
      "Care and recovery planning",
    ],
    icon: "heart",
  },
  {
    id: "orthopaedics",
    name: "Orthopaedics",
    specialty: "Orthopaedics",
    cost: "Illustrative range: USD 4,500–9,500",
    description:
      "Explore bone, joint and mobility care coordination with qualified providers.",
    journey: [
      "Orthopaedic review",
      "Diagnostic confirmation",
      "Procedure discussion",
      "Rehabilitation planning",
    ],
    icon: "bone",
  },
  {
    id: "oncology",
    name: "Oncology",
    specialty: "Oncology",
    cost: "Illustrative range: USD 8,000–20,000",
    description:
      "Explore multidisciplinary cancer-care coordination and second-opinion journeys.",
    journey: [
      "Record preparation",
      "Tumour board review",
      "Treatment discussion",
      "Follow-up coordination",
    ],
    icon: "ribbon",
  },
  {
    id: "neurology",
    name: "Neurology",
    specialty: "Neurology",
    cost: "Illustrative range: USD 5,000–11,000",
    description:
      "Explore neurological assessment and follow-up coordination for defined clinical questions.",
    journey: [
      "Neurology assessment",
      "Diagnostic review",
      "Care plan discussion",
      "Follow-up planning",
    ],
    icon: "brain",
  },
  {
    id: "cosmetic-surgery",
    name: "Cosmetic Surgery",
    specialty: "Plastic Surgery",
    cost: "Illustrative range: USD 3,000–8,000",
    description:
      "Explore elective procedure information and provider consultation pathways.",
    journey: [
      "Eligibility review",
      "Specialist consultation",
      "Procedure information",
      "Recovery planning",
    ],
    icon: "sparkles",
  },
  {
    id: "organ-transplant",
    name: "Organ Transplantation",
    specialty: "Transplant Medicine",
    cost: "Illustrative range: USD 25,000–60,000",
    description:
      "Explore complex transplantation coordination; eligibility and medical decisions remain with qualified transplant teams.",
    journey: [
      "Transplant assessment",
      "Team review",
      "Financial planning",
      "Post-care coordination",
    ],
    icon: "cross",
  },
];

export const enquiries = [
  {
    id: "MB-1048",
    treatment: "Cardiology",
    hospital: "Nila Medical Centre",
    date: "14 Dec 2026",
    status: "Quotation received",
  },
  {
    id: "MB-1022",
    treatment: "Orthopaedics",
    hospital: "Udaya Advanced Medical City",
    date: "03 Dec 2026",
    status: "Consultation booked",
  },
  {
    id: "MB-0981",
    treatment: "Neurology",
    hospital: "Aranya Institute of Care",
    date: "21 Nov 2026",
    status: "Under review",
  },
];
