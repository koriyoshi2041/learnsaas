import { db } from '@/lib/db'
import { auditLogs } from '@/lib/db/schema'

export async function logAuditEvent(params: {
  organizationId: string
  userId?: string
  action: string
  resource: string
  resourceId?: string
  metadata?: Record<string, unknown>
  ipAddress?: string
  userAgent?: string
}) {
  const {
    organizationId,
    userId,
    action,
    resource,
    resourceId,
    metadata,
    ipAddress,
    userAgent,
  } = params

  await db.insert(auditLogs).values({
    organizationId,
    userId,
    action,
    resource,
    resourceId,
    metadata: metadata || {},
    ipAddress,
    userAgent,
  })
}
