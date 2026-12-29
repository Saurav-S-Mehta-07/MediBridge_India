import { Router } from 'express'
import mongoose from 'mongoose'

const router = Router()

router.get('/', (req, res) => {
  const connected = mongoose.connection.readyState === 1
  res.status(connected ? 200 : 503).json({
    success: connected,
    data: { service: 'MediBridge India API', status: connected ? 'ok' : 'database unavailable' },
  })
})

export default router
