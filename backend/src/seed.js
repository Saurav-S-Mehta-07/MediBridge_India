import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { connectDatabase, disconnectDatabase } from './config/database.js'
import { ROLES, USER_STATUSES } from './constants/roles.js'
import { REVIEW_STATUSES, ENQUIRY_STATUSES, QUOTATION_STATUSES } from './constants/workflow.js'
import User from './models/User.js'
import PatientProfile from './models/PatientProfile.js'
import Hospital from './models/Hospital.js'
import Doctor from './models/Doctor.js'
import Treatment from './models/Treatment.js'
import TreatmentEnquiry from './models/TreatmentEnquiry.js'
import Quotation from './models/Quotation.js'

async function upsertUser({ name, email, password, role, hospitalId = null }) {
  const passwordHash = await bcrypt.hash(password, 12)
  return User.findOneAndUpdate(
    { email },
    { $set: { name, passwordHash, role, status: USER_STATUSES.ACTIVE, hospitalId } },
    { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
  )
}

async function seed() {
  await connectDatabase()
  if (process.env.NODE_ENV === 'production') throw new Error('Demo seed is disabled in production')

  const hospital = await Hospital.findOneAndUpdate(
    { slug: 'demo-nila-medical-centre' },
    {
      $set: {
        name: 'Demo Nila Medical Centre',
        city: 'New Delhi',
        state: 'Delhi',
        country: 'India',
        specialties: ['Cardiac sciences', 'Orthopaedics'],
        description: 'Fictional demonstration provider for local development only.',
        facilities: ['Demo inpatient services', 'Demo coordination desk'],
        reviewStatus: REVIEW_STATUSES.APPROVED,
        isPublished: true,
        isDemo: true,
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
  )

  const hospitalPassword = process.env.DEMO_HOSPITAL_PASSWORD || 'Demo-Hospital-Password-123'
  const hospitalUser = await upsertUser({
    name: 'Demo Hospital Coordinator',
    email: 'demo-hospital@medibridge.local',
    password: hospitalPassword,
    role: ROLES.HOSPITAL,
    hospitalId: hospital._id,
  })
  await Hospital.updateOne({ _id: hospital._id }, { $set: { owner: hospitalUser._id } })

  const adminPassword = process.env.DEMO_ADMIN_PASSWORD || 'Demo-Admin-Password-123'
  await upsertUser({
    name: 'Demo MediBridge Admin',
    email: 'demo-admin@medibridge.local',
    password: adminPassword,
    role: ROLES.ADMIN,
  })

  const patientPassword = process.env.DEMO_PATIENT_PASSWORD || 'Demo-Patient-Password-123'
  const patient = await upsertUser({
    name: 'Demo Patient',
    email: 'demo-patient@medibridge.local',
    password: patientPassword,
    role: ROLES.PATIENT,
  })
  await PatientProfile.findOneAndUpdate(
    { user: patient._id },
    { $set: { preferredCountry: 'India', preferredLanguage: 'English' } },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  )

  const treatment = await Treatment.findOneAndUpdate(
    { slug: 'demo-coronary-consultation' },
    { $set: { name: 'Demo Coronary Consultation', specialty: 'Cardiac sciences', description: 'Fictional seed treatment.', isActive: true, isDemo: true } },
    { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
  )

  await Doctor.findOneAndUpdate(
    { name: 'Demo Dr. Anaya Rao', hospital: hospital._id },
    { $set: { specialty: 'Cardiac sciences', profileSummary: 'Fictional demonstration clinician.', reviewStatus: REVIEW_STATUSES.APPROVED, isPublished: true, isDemo: true } },
    { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
  )

  const enquiry = await TreatmentEnquiry.findOneAndUpdate(
    { reference: 'MB-DEMO-2026-001' },
    {
      $set: {
        patient: patient._id,
        treatment: treatment._id,
        specialty: 'Cardiac sciences',
        preferredCity: 'New Delhi',
        preferredHospital: hospital._id,
        requirements: 'Demonstration enquiry only. No real patient or clinical information.',
        status: ENQUIRY_STATUSES.ASSIGNED,
        assignments: [{ hospital: hospital._id, assignedBy: patient._id, assignedAt: new Date() }],
        consent: { shareContactWithAssignedHospitals: false, shareDocumentsWithAssignedHospitals: false },
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
  )

  await Quotation.findOneAndUpdate(
    { enquiry: enquiry._id, hospital: hospital._id, version: 1 },
    {
      $set: {
        submittedBy: hospitalUser._id,
        status: QUOTATION_STATUSES.SUBMITTED,
        type: 'HOSPITAL_ISSUED_QUOTATION',
        currency: 'USD',
        costBreakdown: {
          consultationCharges: 100,
          professionalCharges: 0,
          roomCharges: 0,
          procedureCharges: 0,
          medicationEstimate: 0,
          diagnostics: 50,
          otherCharges: 0,
          travelAccommodationEstimate: 0,
        },
        includedServices: ['Demo coordination review'],
        excludedServices: ['No real clinical services'],
        validity: new Date(Date.now() + 30 * 86400000),
        notes: 'DEMO ONLY. Not a real offer or price.',
        submittedAt: new Date(),
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true },
  )

  console.log('Demo seed complete.')
  console.log('Demo accounts: demo-patient@medibridge.local / demo-hospital@medibridge.local / demo-admin@medibridge.local')
  await disconnectDatabase()
}

seed().catch(async (error) => {
  console.error('Demo seed failed', error.message)
  await disconnectDatabase()
  process.exitCode = 1
})
