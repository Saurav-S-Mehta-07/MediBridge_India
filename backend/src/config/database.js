import mongoose from 'mongoose'
import { env } from './env.js'

export async function connectDatabase() {
  await mongoose.connect(env.MONGODB_URI, {
    serverSelectionTimeoutMS: 8000,
    autoIndex: env.NODE_ENV !== 'production',
  })
  return mongoose.connection
}

export async function disconnectDatabase() {
  await mongoose.disconnect()
}
