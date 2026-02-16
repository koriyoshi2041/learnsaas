import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

let _ratelimit: Ratelimit | null = null

function getRatelimit(): Ratelimit | null {
  if (_ratelimit) return _ratelimit
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim()
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  if (!url || !token) return null
  _ratelimit = new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(10, '10 s'),
    analytics: true,
  })
  return _ratelimit
}

export default auth(async (req) => {
  const { nextUrl } = req
  const isAuthenticated = !!req.auth

  const isAuthRoute =
    nextUrl.pathname.startsWith('/login') ||
    nextUrl.pathname.startsWith('/register')
  const isDashboardRoute = nextUrl.pathname.startsWith('/dashboard')
  const isApiRoute = nextUrl.pathname.startsWith('/api')

  // Rate limiting for API routes
  if (isApiRoute) {
    const limiter = getRatelimit()
    if (limiter) {
      const ip =
        req.headers.get('x-forwarded-for')?.split(',')[0] ?? '127.0.0.1'
      const { success } = await limiter.limit(ip)

      if (!success) {
        return NextResponse.json(
          { error: 'Too many requests' },
          { status: 429 }
        )
      }
    }
  }

  // Redirect authenticated users away from auth pages
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL('/dashboard', nextUrl))
  }

  // Protect dashboard routes
  if (isDashboardRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL('/login', nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|public/).*)'],
}
