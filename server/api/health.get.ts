// GET /api/health — lightweight readiness check.
// Cache it in production if you like, e.g. routeRules '/api/health': { cache: { maxAge: 30 } }
export default defineEventHandler(() => {
  return {
    status: 'ok',
    timestamp: Date.now(),
  }
})
