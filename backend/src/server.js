import 'dotenv/config'
import { connectDatabase, disconnectDatabase } from './config/database.js'
import { env } from './config/env.js'
import app from './app.js'

try {
  await connectDatabase()
  const server = app.listen(env.PORT, () => {
    console.log(`MediBridge API listening on port ${env.PORT}`)
  })

  async function shutdown(signal) {
    console.log(`${signal} received; closing API connections`)
    server.close(async () => {
      await disconnectDatabase()
      process.exit(0)
    })
  }

  process.once('SIGINT', () => shutdown('SIGINT'))
  process.once('SIGTERM', () => shutdown('SIGTERM'))
} catch (error) {
  console.error('API startup failed', { name: error.name, message: error.message })
  process.exitCode = 1
}
