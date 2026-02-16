'use server'

import { z } from 'zod'
import { db } from '@/lib/db'
import { organizations, memberships } from '@/lib/db/schema'
import { requireAuth } from '@/lib/auth/session'
import { requirePermission } from '@/lib/auth/rbac'
import { eq, and } from 'drizzle-orm'

const createOrgSchema = z.object({
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .min(1)
    .max(50)
    .regex(/^[a-z0-9-]+$/),
})

const updateOrgSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  slug: z
    .string()
    .min(1)
    .max(50)
    .regex(/^[a-z0-9-]+$/)
    .optional(),
})

export async function createOrganization(
  data: z.infer<typeof createOrgSchema>
) {
  try {
    const session = await requireAuth()
    const validated = createOrgSchema.parse(data)

    // Check slug uniqueness
    const existing = await db.query.organizations.findFirst({
      where: eq(organizations.slug, validated.slug),
    })

    if (existing) {
      return {
        success: false,
        error: 'Organization slug already exists',
      }
    }

    // Create organization
    const [org] = await db
      .insert(organizations)
      .values({
        name: validated.name,
        slug: validated.slug,
      })
      .returning()

    // Create owner membership
    await db.insert(memberships).values({
      userId: session.user.id,
      organizationId: org.id,
      role: 'owner',
    })

    return {
      success: true,
      data: org,
    }
  } catch (error) {
    console.error('Failed to create organization:', error)
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'Failed to create organization',
    }
  }
}

export async function getOrganizations() {
  try {
    const session = await requireAuth()

    const userMemberships = await db.query.memberships.findMany({
      where: eq(memberships.userId, session.user.id),
      with: {
        organization: true,
      },
    })

    const orgsWithRoles = userMemberships.map((m) => ({
      ...m.organization,
      role: m.role,
    }))

    return {
      success: true,
      data: orgsWithRoles,
    }
  } catch (error) {
    console.error('Failed to get organizations:', error)
    return {
      success: false,
      error:
        error instanceof Error ? error.message : 'Failed to get organizations',
    }
  }
}

export async function updateOrganization(
  orgId: string,
  data: z.infer<typeof updateOrgSchema>
) {
  try {
    const session = await requireAuth()
    const validated = updateOrgSchema.parse(data)

    // Check permissions
    await requirePermission(session.user.id, orgId, 'org:update')

    // Check slug uniqueness if changing slug
    if (validated.slug) {
      const existing = await db.query.organizations.findFirst({
        where: and(
          eq(organizations.slug, validated.slug),
          eq(organizations.id, orgId)
        ),
      })

      if (existing && existing.id !== orgId) {
        return {
          success: false,
          error: 'Organization slug already exists',
        }
      }
    }

    const [updated] = await db
      .update(organizations)
      .set({
        ...validated,
        updatedAt: new Date(),
      })
      .where(eq(organizations.id, orgId))
      .returning()

    return {
      success: true,
      data: updated,
    }
  } catch (error) {
    console.error('Failed to update organization:', error)
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'Failed to update organization',
    }
  }
}
