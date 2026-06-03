import express from 'express'
import cors from 'cors'
import { env } from './config/env.js'
import apiRouter from './routes/index.js'
import { notFoundHandler } from './middleware/notFound.js'
import { errorHandler } from './middleware/errorHandler.js'

export function createApp() {
  const app = express()

  app.use(
    cors({
      origin: env.clientOrigin,
      credentials: true,
    }),
  )
  app.use(express.json())

  app.get('/', (req, res) => {
    res.json({
      data: {
        message: 'COZY 커피 주문 앱 API',
        docs: 'docs/PRD.md 12절',
      },
    })
  })

  app.use('/api', apiRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
