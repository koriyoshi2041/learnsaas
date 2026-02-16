import { describe, it, expect, vi, beforeEach } from 'vitest'

const { mockValues, mockInsert } = vi.hoisted(() => {
  const mockValues = vi.fn().mockResolvedValue(undefined)
  const mockInsert = vi.fn().mockReturnValue({ values: mockValues })
  return { mockValues, mockInsert }
})

vi.mock('@/lib/db', () => ({
  db: {
    insert: mockInsert,
  },
}))

vi.mock('@/lib/db/schema', () => ({
  auditLogs: Symbol('auditLogs'),
}))

import { logAuditEvent } from '@/lib/audit'
import { auditLogs } from '@/lib/db/schema'

describe('logAuditEvent', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockInsert.mockReturnValue({ values: mockValues })
  })

  it('calls db.insert with the auditLogs table', async () => {
    await logAuditEvent({
      organizationId: 'org-1',
      action: 'user.login',
      resource: 'user',
    })

    expect(mockInsert).toHaveBeenCalledOnce()
    expect(mockInsert).toHaveBeenCalledWith(auditLogs)
  })

  it('passes required params to values', async () => {
    await logAuditEvent({
      organizationId: 'org-1',
      action: 'user.login',
      resource: 'user',
    })

    expect(mockValues).toHaveBeenCalledOnce()
    expect(mockValues).toHaveBeenCalledWith(
      expect.objectContaining({
        organizationId: 'org-1',
        action: 'user.login',
        resource: 'user',
      })
    )
  })

  it('passes optional userId when provided', async () => {
    await logAuditEvent({
      organizationId: 'org-1',
      userId: 'user-42',
      action: 'settings.update',
      resource: 'settings',
    })

    expect(mockValues).toHaveBeenCalledWith(
      expect.objectContaining({
        userId: 'user-42',
      })
    )
  })

  it('passes optional resourceId when provided', async () => {
    await logAuditEvent({
      organizationId: 'org-1',
      action: 'member.remove',
      resource: 'member',
      resourceId: 'member-99',
    })

    expect(mockValues).toHaveBeenCalledWith(
      expect.objectContaining({
        resourceId: 'member-99',
      })
    )
  })

  it('passes metadata as provided', async () => {
    const metadata = { reason: 'policy violation', severity: 'high' }

    await logAuditEvent({
      organizationId: 'org-1',
      action: 'member.remove',
      resource: 'member',
      metadata,
    })

    expect(mockValues).toHaveBeenCalledWith(
      expect.objectContaining({
        metadata,
      })
    )
  })

  it('defaults metadata to empty object when not provided', async () => {
    await logAuditEvent({
      organizationId: 'org-1',
      action: 'user.login',
      resource: 'user',
    })

    expect(mockValues).toHaveBeenCalledWith(
      expect.objectContaining({
        metadata: {},
      })
    )
  })

  it('passes optional ipAddress when provided', async () => {
    await logAuditEvent({
      organizationId: 'org-1',
      action: 'user.login',
      resource: 'user',
      ipAddress: '192.168.1.1',
    })

    expect(mockValues).toHaveBeenCalledWith(
      expect.objectContaining({
        ipAddress: '192.168.1.1',
      })
    )
  })

  it('passes optional userAgent when provided', async () => {
    await logAuditEvent({
      organizationId: 'org-1',
      action: 'user.login',
      resource: 'user',
      userAgent: 'Mozilla/5.0',
    })

    expect(mockValues).toHaveBeenCalledWith(
      expect.objectContaining({
        userAgent: 'Mozilla/5.0',
      })
    )
  })

  it('passes all optional fields together', async () => {
    await logAuditEvent({
      organizationId: 'org-1',
      userId: 'user-1',
      action: 'member.invite',
      resource: 'member',
      resourceId: 'invite-1',
      metadata: { email: 'test@example.com' },
      ipAddress: '10.0.0.1',
      userAgent: 'TestAgent/1.0',
    })

    expect(mockValues).toHaveBeenCalledWith({
      organizationId: 'org-1',
      userId: 'user-1',
      action: 'member.invite',
      resource: 'member',
      resourceId: 'invite-1',
      metadata: { email: 'test@example.com' },
      ipAddress: '10.0.0.1',
      userAgent: 'TestAgent/1.0',
    })
  })
})
