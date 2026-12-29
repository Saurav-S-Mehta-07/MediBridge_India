import { getTreatment, listTreatments } from '../services/treatment.service.js'
import { successResponse } from '../views/response.view.js'

export async function list(req, res) {
  const { records, meta } = await listTreatments(req.validatedQuery)
  res.json(successResponse(records, meta))
}

export async function detail(req, res) {
  const treatment = await getTreatment(req.params.slug)
  res.json(successResponse(treatment))
}
