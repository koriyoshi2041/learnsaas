import { cache } from 'react'
import { db } from '@/lib/db'
import { organizations, memberships } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

export const getUserOrganizations = cache(async (userId: string) => {
  return await db.query.memberships.findMany({
    where: eq(memberships.userId, userId),
    with: {
      organization: true,
    },
  })
})

export const getOrganizationBySlug = cache(async (slug: string) => {
  return await db.query.organizations.findFirst({
    where: eq(organizations.slug, slug),
  })
})
