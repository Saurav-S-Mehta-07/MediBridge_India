import { Router } from 'express'
import * as notificationController from '../controllers/notification.controller.js'
import { authenticate } from '../middleware/authenticate.js'
import { validate } from '../middleware/validate.js'
import { notificationIdParams, notificationListQuery } from '../validators/notification.validators.js'

const router = Router()
router.use(authenticate)
router.get('/', validate({ query: notificationListQuery }), notificationController.list)
router.patch('/read-all', notificationController.markReadAll)
router.patch('/:notificationId/read', validate({ params: notificationIdParams }), notificationController.markRead)

export default router
