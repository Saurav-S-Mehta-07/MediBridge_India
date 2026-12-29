import { Router } from 'express'
import { ROLES } from '../constants/roles.js'
import * as enquiryController from '../controllers/enquiry.controller.js'
import { authenticate } from '../middleware/authenticate.js'
import { authorize } from '../middleware/authorize.js'
import { validate } from '../middleware/validate.js'
import { enquiryIdParams, enquiryListQuery, createEnquiryBody, withdrawEnquiryBody } from '../validators/enquiry.validators.js'

const router = Router()

router.use(authenticate)
router.get('/hospital/assigned', authorize(ROLES.HOSPITAL), validate({ query: enquiryListQuery }), enquiryController.listAssigned)
router.get('/', authorize(ROLES.PATIENT), validate({ query: enquiryListQuery }), enquiryController.listMine)
router.post('/', authorize(ROLES.PATIENT), validate({ body: createEnquiryBody }), enquiryController.create)
router.get('/:enquiryId', authorize(ROLES.PATIENT, ROLES.HOSPITAL, ROLES.ADMIN), validate({ params: enquiryIdParams }), enquiryController.detail)
router.patch('/:enquiryId/withdraw', authorize(ROLES.PATIENT), validate({ params: enquiryIdParams, body: withdrawEnquiryBody }), enquiryController.withdraw)

export default router
