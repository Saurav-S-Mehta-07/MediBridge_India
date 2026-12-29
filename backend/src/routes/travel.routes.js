import { Router } from 'express'
import { ROLES } from '../constants/roles.js'
import * as travelController from '../controllers/travel.controller.js'
import { authenticate } from '../middleware/authenticate.js'
import { authorize } from '../middleware/authorize.js'
import { validate } from '../middleware/validate.js'
import { createTravelBody, travelIdParams, travelListQuery } from '../validators/travel.validators.js'

const router = Router()
router.use(authenticate)
router.get('/', authorize(ROLES.PATIENT), validate({ query: travelListQuery }), travelController.listMine)
router.post('/', authorize(ROLES.PATIENT), validate({ body: createTravelBody }), travelController.create)
router.patch('/:travelRequestId/cancel', authorize(ROLES.PATIENT), validate({ params: travelIdParams }), travelController.cancel)

export default router
