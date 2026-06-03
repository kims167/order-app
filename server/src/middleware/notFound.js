export function notFoundHandler(req, res) {
  res.status(404).json({
    error: {
      message: `경로를 찾을 수 없습니다: ${req.method} ${req.originalUrl}`,
    },
  })
}
