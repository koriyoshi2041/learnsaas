import { cache } from 'react'
import { db } from '@/lib/db'
import { memberships } from '@/lib/db/schema'
import { eq, and } from 'drizzle-orm'

export type Role = 'owner' | 'admin' | 'member' | 'viewer'

export const permissions = {
  owner: [
    'org:update',
    'org:delete',
    'member:invite',
    'member:remove',
    'billing:manage',
    'settings:manage',
  ],
  admin: ['org:update', 'member:invite', 'member:remove', 'settings:manage'],
  member: ['org:view'],
  viewer: ['org:view'],
} as const

export const getUserRole = cache(
  async (userId: string, orgId: string): Promise<Role | null> => {
    const membership = await db.query.memberships.findFirst({
      where: and(
        eq(memberships.userId, userId),
        eq(memberships.organizationId, orgId)
      ),
    })

    return (membership?.role as Role) ?? null
  }
)

export const hasPermission = cache(
  async (
    userId: string,
    orgId: string,
    permission: string
  ): Promise<boolean> => {
    const role = await getUserRole(userId, orgId)
    if (!role) return false

    return (permissions[role] as readonly string[]).includes(permission)
  }
)

export const requirePermission = async (
  userId: string,
  orgId: string,
  permission: string
): Promise<void> => {
  const allowed = await hasPermission(userId, orgId, permission)
  if (!allowed) {
    throw new Error('Insufficient permissions')
  }
}
