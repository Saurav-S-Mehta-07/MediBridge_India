import { Router } from 'express'
import { detail, list } from '../controllers/treatment.controller.js'
import { validate } from '../middleware/validate.js'
import { directoryQuery, slugParams } from '../validators/directory.validators.js'

const router = Router()
router.get('/', validate({ query: directoryQuery }), list)
router.get('/:slug', validate({ params: slugParams }), detail)

export default router
