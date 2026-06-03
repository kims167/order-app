import { createApp } from './app.js'
import { env } from './config/env.js'
import { testConnection, closePool } from './db/index.js'

async function start() {
  await testConnection()
  console.log(`[db] Connected to ${env.db.database}@${env.db.host}:${env.db.port}`)

  const app = createApp()

  const server = app.listen(env.port, () => {
    console.log(`[server] http://localhost:${env.port}`)
    console.log(`[server] API base http://localhost:${env.port}/api`)
    console.log(`[server] CORS origin ${env.clientOrigin}`)
  })

  const shutdown = async () => {
    server.close()
    await closePool()
    process.exit(0)
  }

  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

start().catch((err) => {
  console.error('[server] Failed to start:', err.message)
  process.exit(1)
})
