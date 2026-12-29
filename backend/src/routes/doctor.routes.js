import { Router } from 'express'
import { list, detail } from '../controllers/doctor.controller.js'
import { validate } from '../middleware/validate.js'
import { directoryQuery } from '../validators/directory.validators.js'

const router = Router()
router.get('/', validate({ query: directoryQuery }), list)
router.get('/:doctorId', detail)

export default router
