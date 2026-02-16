import { redirect } from 'next/navigation'
import { requireAuth } from '@/lib/auth/session'
import { getOrganizationBySlug } from '@/lib/auth/org-context'
import { getUserRole } from '@/lib/auth/rbac'
import { db } from '@/lib/db'
import { memberships } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { InviteMemberForm } from './invite-form'

export default async function MembersPage({
  params,
}: {
  params: Promise<{ orgSlug: string }>
}) {
  const { orgSlug } = await params
  const session = await requireAuth().catch(() => redirect('/login'))
  const org = await getOrganizationBySlug(orgSlug)

  if (!org) {
    redirect('/dashboard')
  }

  const userRole = await getUserRole(session.user.id, org.id)
  if (!userRole) {
    redirect('/dashboard')
  }

  const members = await db.query.memberships.findMany({
    where: eq(memberships.organizationId, org.id),
    with: {
      user: true,
    },
  })

  const canInvite = userRole === 'owner' || userRole === 'admin'

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Members</h1>
          <p className="text-muted-foreground">
            Manage your team members and roles.
          </p>
        </div>
        {canInvite && <InviteMemberForm organizationId={org.id} />}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
          <CardDescription>
            {members.length} member{members.length !== 1 ? 's' : ''} in{' '}
            {org.name}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Joined</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {members.map((member) => (
                <TableRow key={member.id}>
                  <TableCell className="font-medium">
                    {member.user.name ?? 'Unknown'}
                  </TableCell>
                  <TableCell>{member.user.email}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        member.role === 'owner' ? 'default' : 'secondary'
                      }
                    >
                      {member.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {new Date(member.createdAt).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
