import { redirect } from 'next/navigation'
import { requireAuth } from '@/lib/auth/session'
import { getOrganizationBySlug } from '@/lib/auth/org-context'
import { getUserRole } from '@/lib/auth/rbac'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { OrgSettingsForm } from './settings-form'

export default async function SettingsPage({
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

  const canManage = userRole === 'owner' || userRole === 'admin'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your organization settings.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>General</CardTitle>
          <CardDescription>Update your organization details.</CardDescription>
        </CardHeader>
        <CardContent>
          <OrgSettingsForm
            orgId={org.id}
            initialName={org.name}
            initialSlug={org.slug}
            disabled={!canManage}
          />
        </CardContent>
      </Card>
    </div>
  )
}
