import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

let _aiRateLimiter: Ratelimit | null = null

function getAIRateLimiter(): Ratelimit {
  if (_aiRateLimiter) return _aiRateLimiter
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim()
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  if (!url || !token) {
    throw new Error(
      'UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are required'
    )
  }
  _aiRateLimiter = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(20, '1 m'),
    prefix: 'ai-rate-limit',
  })
  return _aiRateLimiter
}

export async function checkAIRateLimit(identifier: string): Promise<boolean> {
  const { success } = await getAIRateLimiter().limit(identifier)
  return success
}
