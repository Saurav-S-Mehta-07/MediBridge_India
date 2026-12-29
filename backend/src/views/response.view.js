export function successResponse(data, meta) {
  return meta ? { success: true, data, meta } : { success: true, data }
}

export function publicUser(user) {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
    hospitalId: user.hospitalId ? String(user.hospitalId) : null,
  }
}

export function publicHospital(hospital) {
  return {
    id: String(hospital._id),
    slug: hospital.slug,
    name: hospital.name,
    city: hospital.city,
    state: hospital.state,
    country: hospital.country,
    specialties: hospital.specialties,
    description: hospital.description,
    facilities: hospital.facilities,
    isDemo: hospital.isDemo,
    reviewStatus: hospital.reviewStatus,
    accreditations: (hospital.accreditations || [])
      .filter((item) => item.status === 'APPROVED')
      .map(({ name, status, verifiedAt }) => ({ name, status, verifiedAt })),
  }
}

export function publicDoctor(doctor) {
  const hospital = doctor.hospital && typeof doctor.hospital === 'object'
    ? { id: String(doctor.hospital._id), name: doctor.hospital.name, city: doctor.hospital.city, isDemo: doctor.hospital.isDemo }
    : String(doctor.hospital)
  return {
    id: String(doctor._id),
    name: doctor.name,
    specialty: doctor.specialty,
    hospital,
    profileSummary: doctor.profileSummary,
    isDemo: doctor.isDemo,
    reviewStatus: doctor.reviewStatus,
  }
}

export function patientEnquiry(enquiry) {
  return {
    id: String(enquiry._id),
    reference: enquiry.reference,
    specialty: enquiry.specialty,
    treatment: enquiry.treatment,
    preferredCity: enquiry.preferredCity,
    preferredHospital: enquiry.preferredHospital,
    requirements: enquiry.requirements,
    expectedTravelPeriod: enquiry.expectedTravelPeriod,
    budget: enquiry.budget,
    preferredLanguage: enquiry.preferredLanguage,
    consent: enquiry.consent,
    status: enquiry.status,
    assignments: (enquiry.assignments || []).map((assignment) => ({
      hospital: assignment.hospital,
      assignedAt: assignment.assignedAt,
    })),
    createdAt: enquiry.createdAt,
    updatedAt: enquiry.updatedAt,
  }
}

export function hospitalEnquiry(enquiry, patient) {
  const data = patientEnquiry(enquiry)
  delete data.assignments
  data.patient = patient
    ? { id: String(patient._id), name: patient.name, email: patient.email }
    : { id: String(enquiry.patient), contact: 'Not shared by patient consent' }
  return data
}

export function publicQuotation(quotation) {
  return {
    id: String(quotation._id),
    enquiry: String(quotation.enquiry),
    hospital: String(quotation.hospital),
    type: quotation.type,
    status: quotation.status,
    version: quotation.version,
    currency: quotation.currency,
    costBreakdown: quotation.costBreakdown,
    totalEstimatedAmount: quotation.totalEstimatedAmount,
    includedServices: quotation.includedServices,
    excludedServices: quotation.excludedServices,
    validity: quotation.validity,
    notes: quotation.notes,
    submittedAt: quotation.submittedAt,
    createdAt: quotation.createdAt,
  }
}
