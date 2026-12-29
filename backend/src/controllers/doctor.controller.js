import { listPublicDoctors, getPublicDoctor } from '../services/doctor.service.js'
import { successResponse, publicDoctor } from '../views/response.view.js'

export async function list(req, res) {
  const { records, meta } = await listPublicDoctors(req.validatedQuery)
  res.json(successResponse(records.map(publicDoctor), meta))
}

export async function detail(req, res) {
  const doctor = await getPublicDoctor(req.params.doctorId)
  res.json(successResponse(publicDoctor(doctor)))
}
