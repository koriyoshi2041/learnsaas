'use server'

import { z } from 'zod'
import { db } from '@/lib/db'
import { memberships, invitations } from '@/lib/db/schema'
import { requireAuth } from '@/lib/auth/session'
import { requirePermission } from '@/lib/auth/rbac'
import { eq, and } from 'drizzle-orm'
import crypto from 'crypto'

const inviteMemberSchema = z.object({
  email: z.string().email(),
  organizationId: z.string(),
  role: z.enum(['admin', 'member', 'viewer']),
})

const removeMemberSchema = z.object({
  membershipId: z.string(),
  organizationId: z.string(),
})

const acceptInvitationSchema = z.object({
  token: z.string(),
})

export async function inviteMember(data: z.infer<typeof inviteMemberSchema>) {
  try {
    const session = await requireAuth()
    const validated = inviteMemberSchema.parse(data)

    // Check permissions
    await requirePermission(
      session.user.id,
      validated.organizationId,
      'member:invite'
    )

    // Generate invitation token
    const token = crypto.randomBytes(32).toString('hex')

    const [invitation] = await db
      .insert(invitations)
      .values({
        email: validated.email,
        organizationId: validated.organizationId,
        role: validated.role,
        token,
        invitedBy: session.user.id,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      })
      .returning()

    return {
      success: true,
      data: invitation,
    }
  } catch (error) {
    console.error('Failed to invite member:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to invite member',
    }
  }
}

export async function removeMember(data: z.infer<typeof removeMemberSchema>) {
  try {
    const session = await requireAuth()
    const validated = removeMemberSchema.parse(data)

    // Check permissions
    await requirePermission(
      session.user.id,
      validated.organizationId,
      'member:remove'
    )

    await db
      .delete(memberships)
      .where(
        and(
          eq(memberships.id, validated.membershipId),
          eq(memberships.organizationId, validated.organizationId)
        )
      )

    return {
      success: true,
    }
  } catch (error) {
    console.error('Failed to remove member:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to remove member',
    }
  }
}

export async function acceptInvitation(
  data: z.infer<typeof acceptInvitationSchema>
) {
  try {
    const session = await requireAuth()
    const validated = acceptInvitationSchema.parse(data)

    // Find invitation by token
    const invitation = await db.query.invitations.findFirst({
      where: eq(invitations.token, validated.token),
    })

    if (!invitation) {
      return {
        success: false,
        error: 'Invalid invitation token',
      }
    }

    // Check if invitation is expired
    if (invitation.expiresAt && invitation.expiresAt < new Date()) {
      return {
        success: false,
        error: 'Invitation has expired',
      }
    }

    // Check if email matches
    if (invitation.email !== session.user.email) {
      return {
        success: false,
        error: 'Invitation email does not match your account',
      }
    }

    // Create membership
    const [membership] = await db
      .insert(memberships)
      .values({
        userId: session.user.id,
        organizationId: invitation.organizationId,
        role: invitation.role,
      })
      .returning()

    // Delete invitation
    await db.delete(invitations).where(eq(invitations.id, invitation.id))

    return {
      success: true,
      data: membership,
    }
  } catch (error) {
    console.error('Failed to accept invitation:', error)
    return {
      success: false,
      error:
        error instanceof Error ? error.message : 'Failed to accept invitation',
    }
  }
}
