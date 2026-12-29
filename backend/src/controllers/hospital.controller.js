import { listPublicHospitals, getPublicHospital } from '../services/hospital.service.js'
import { successResponse, publicHospital } from '../views/response.view.js'

export async function list(req, res) {
  const { records, meta } = await listPublicHospitals(req.validatedQuery)
  res.json(successResponse(records.map(publicHospital), meta))
}

export async function detail(req, res) {
  const hospital = await getPublicHospital(req.params.slug)
  res.json(successResponse(publicHospital(hospital)))
}
