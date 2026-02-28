const rateLimit = new Map<string, { count: number; resetTime: number }>()

const WINDOW_MS = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000') // 1 minute
const MAX_REQUESTS = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '10')

export function checkRateLimit(identifier: string): { allowed: boolean; remaining: number; resetIn: number } {
  const now = Date.now()
  const record = rateLimit.get(identifier)

  // Clean up old entries periodically
  if (Math.random() < 0.01) {
    for (const [key, value] of rateLimit.entries()) {
      if (value.resetTime < now) {
        rateLimit.delete(key)
      }
    }
  }

  if (!record || record.resetTime < now) {
    // New window
    rateLimit.set(identifier, { count: 1, resetTime: now + WINDOW_MS })
    return { allowed: true, remaining: MAX_REQUESTS - 1, resetIn: WINDOW_MS }
  }

  if (record.count >= MAX_REQUESTS) {
    return { 
      allowed: false, 
      remaining: 0, 
      resetIn: record.resetTime - now 
    }
  }

  record.count++
  return { 
    allowed: true, 
    remaining: MAX_REQUESTS - record.count, 
    resetIn: record.resetTime - now 
  }
}

export function getRateLimitHeaders(result: { remaining: number; resetIn: number }): HeadersInit {
  return {
    'X-RateLimit-Remaining': result.remaining.toString(),
    'X-RateLimit-Reset': Math.ceil(result.resetIn / 1000).toString(),
  }
}

