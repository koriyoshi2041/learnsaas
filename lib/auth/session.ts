import { cache } from 'react'
import { auth } from './index'
import type { Session } from 'next-auth'

export const getSession = cache(async () => {
  return await auth()
})

export type AuthenticatedSession = Session & {
  user: NonNullable<Session['user']> & { id: string }
}

export const requireAuth = cache(async (): Promise<AuthenticatedSession> => {
  const session = await getSession()
  if (!session?.user?.id) {
    throw new Error('Authentication required')
  }
  return session as AuthenticatedSession
})
