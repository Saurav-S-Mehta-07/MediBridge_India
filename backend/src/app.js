import crypto from 'node:crypto'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import { env } from './config/env.js'
import { protectMutations } from './middleware/csrf.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'
import authRouter from './routes/auth.routes.js'
import adminRouter from './routes/admin.routes.js'
import doctorRouter from './routes/doctor.routes.js'
import enquiryRouter from './routes/enquiry.routes.js'
import healthRouter from './routes/health.routes.js'
import hospitalRouter from './routes/hospital.routes.js'
import notificationRouter from './routes/notification.routes.js'
import treatmentRouter from './routes/treatment.routes.js'
import quotationRouter from './routes/quotation.routes.js'
import travelRouter from './routes/travel.routes.js'
import appointmentRouter from './routes/appointment.routes.js'
import documentRouter from './routes/document.routes.js'
import userRouter from './routes/user.routes.js'
import patientRouter from './routes/patient.routes.js'
import aiRouter from './routes/ai.routes.js'

const app = express()

app.use(helmet())
app.use(cors({
  origin: env.FRONTEND_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'X-CSRF-Token'],
}))
app.use((req, res, next) => {
  req.id = crypto.randomUUID()
  res.setHeader('X-Request-ID', req.id)
  next()
})
app.use(cookieParser())
app.use(express.json({ limit: '100kb' }))
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 200, standardHeaders: true, legacyHeaders: false }))
app.use(protectMutations)
app.use('/api/v1/health', healthRouter)
app.use('/api/v1/auth', authRouter)
app.use('/api/v1/admin', adminRouter)
app.use('/api/v1/enquiries', enquiryRouter)
app.use('/api/v1/hospitals', hospitalRouter)
app.use('/api/v1/notifications', notificationRouter)
app.use('/api/v1/doctors', doctorRouter)
app.use('/api/v1/treatments', treatmentRouter)
app.use('/api/v1/quotations', quotationRouter)
app.use('/api/v1/travel', travelRouter)
app.use('/api/v1/appointments', appointmentRouter)
app.use('/api/v1/documents', documentRouter)
app.use('/api/v1/users', userRouter)
app.use('/api/v1/patients', patientRouter)
app.use('/api/v1/ai', aiRouter)

app.use(notFound)
app.use(errorHandler)

export default app
