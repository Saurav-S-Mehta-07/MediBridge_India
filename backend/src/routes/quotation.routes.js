import { Router } from 'express'
import { ROLES } from '../constants/roles.js'
import * as quotationController from '../controllers/quotation.controller.js'
import { authenticate } from '../middleware/authenticate.js'
import { authorize } from '../middleware/authorize.js'
import { validate } from '../middleware/validate.js'
import { createQuotationBody, quotationListQuery } from '../validators/quotation.validators.js'

const router = Router()
router.use(authenticate)
router.get('/', authorize(ROLES.PATIENT, ROLES.HOSPITAL, ROLES.ADMIN), validate({ query: quotationListQuery }), quotationController.list)
router.post('/', authorize(ROLES.HOSPITAL), validate({ body: createQuotationBody }), quotationController.create)

export default router
