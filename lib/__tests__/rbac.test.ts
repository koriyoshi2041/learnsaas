import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('@/lib/db', () => ({
  db: {
    query: {
      memberships: {
        findFirst: vi.fn(),
      },
    },
  },
}))

vi.mock('react', () => ({
  cache: <T extends (...args: unknown[]) => unknown>(fn: T) => fn,
}))

import {
  permissions,
  getUserRole,
  hasPermission,
  requirePermission,
} from '@/lib/auth/rbac'
import { db } from '@/lib/db'

const mockFindFirst = db.query.memberships.findFirst as ReturnType<typeof vi.fn>

describe('permissions', () => {
  it('defines permissions for owner role', () => {
    expect(permissions.owner).toContain('org:update')
    expect(permissions.owner).toContain('org:delete')
    expect(permissions.owner).toContain('member:invite')
    expect(permissions.owner).toContain('member:remove')
    expect(permissions.owner).toContain('billing:manage')
    expect(permissions.owner).toContain('settings:manage')
  })

  it('defines permissions for admin role', () => {
    expect(permissions.admin).toContain('org:update')
    expect(permissions.admin).toContain('member:invite')
    expect(permissions.admin).toContain('member:remove')
    expect(permissions.admin).toContain('settings:manage')
  })

  it('admin does not have owner-only permissions', () => {
    const adminPerms = permissions.admin as readonly string[]
    expect(adminPerms).not.toContain('org:delete')
    expect(adminPerms).not.toContain('billing:manage')
  })

  it('defines permissions for member role', () => {
    expect(permissions.member).toContain('org:view')
    expect(permissions.member).toHaveLength(1)
  })

  it('defines permissions for viewer role', () => {
    expect(permissions.viewer).toContain('org:view')
    expect(permissions.viewer).toHaveLength(1)
  })

  it('owner has the most permissions', () => {
    expect(permissions.owner.length).toBeGreaterThan(permissions.admin.length)
    expect(permissions.admin.length).toBeGreaterThan(permissions.member.length)
  })

  it('member and viewer have the same permissions', () => {
    expect([...permissions.member]).toEqual([...permissions.viewer])
  })
})

describe('getUserRole', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns the role when membership exists', async () => {
    mockFindFirst.mockResolvedValue({ role: 'admin' })

    const role = await getUserRole('user-1', 'org-1')
    expect(role).toBe('admin')
  })

  it('returns null when membership does not exist', async () => {
    mockFindFirst.mockResolvedValue(undefined)

    const role = await getUserRole('user-1', 'org-1')
    expect(role).toBeNull()
  })

  it('queries the database with correct parameters', async () => {
    mockFindFirst.mockResolvedValue({ role: 'member' })

    await getUserRole('user-123', 'org-456')

    expect(mockFindFirst).toHaveBeenCalledOnce()
    expect(mockFindFirst).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.anything(),
      })
    )
  })
})

describe('hasPermission', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns true when user has the permission', async () => {
    mockFindFirst.mockResolvedValue({ role: 'owner' })

    const result = await hasPermission('user-1', 'org-1', 'org:delete')
    expect(result).toBe(true)
  })

  it('returns false when user does not have the permission', async () => {
    mockFindFirst.mockResolvedValue({ role: 'member' })

    const result = await hasPermission('user-1', 'org-1', 'org:delete')
    expect(result).toBe(false)
  })

  it('returns false when user has no membership', async () => {
    mockFindFirst.mockResolvedValue(undefined)

    const result = await hasPermission('user-1', 'org-1', 'org:update')
    expect(result).toBe(false)
  })

  it('admin can invite members', async () => {
    mockFindFirst.mockResolvedValue({ role: 'admin' })

    const result = await hasPermission('user-1', 'org-1', 'member:invite')
    expect(result).toBe(true)
  })

  it('member cannot invite members', async () => {
    mockFindFirst.mockResolvedValue({ role: 'member' })

    const result = await hasPermission('user-1', 'org-1', 'member:invite')
    expect(result).toBe(false)
  })

  it('viewer can view the org', async () => {
    mockFindFirst.mockResolvedValue({ role: 'viewer' })

    const result = await hasPermission('user-1', 'org-1', 'org:view')
    expect(result).toBe(true)
  })

  it('returns false for a nonexistent permission', async () => {
    mockFindFirst.mockResolvedValue({ role: 'owner' })

    const result = await hasPermission('user-1', 'org-1', 'nonexistent:perm')
    expect(result).toBe(false)
  })
})

describe('requirePermission', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('does not throw when user has the permission', async () => {
    mockFindFirst.mockResolvedValue({ role: 'owner' })

    await expect(
      requirePermission('user-1', 'org-1', 'org:delete')
    ).resolves.toBeUndefined()
  })

  it('throws when user lacks the permission', async () => {
    mockFindFirst.mockResolvedValue({ role: 'member' })

    await expect(
      requirePermission('user-1', 'org-1', 'org:delete')
    ).rejects.toThrow('Insufficient permissions')
  })

  it('throws when user has no membership', async () => {
    mockFindFirst.mockResolvedValue(undefined)

    await expect(
      requirePermission('user-1', 'org-1', 'org:update')
    ).rejects.toThrow('Insufficient permissions')
  })
})
