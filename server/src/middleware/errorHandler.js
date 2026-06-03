import { env } from '../config/env.js'

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    next(err)
    return
  }

  const status = err.status ?? err.statusCode ?? 500
  const message = err.message ?? '서버 오류가 발생했습니다.'

  if (env.isDev) {
    console.error(err)
  }

  res.status(status).json({
    error: {
      message,
      ...(env.isDev && err.stack ? { stack: err.stack } : {}),
    },
  })
}
