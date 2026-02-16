import { redirect } from 'next/navigation'
import { requireAuth } from '@/lib/auth/session'
import { getOrganizations } from '@/actions/organizations'
import { DashboardSidebar } from '@/components/layouts/dashboard-sidebar'
import { DashboardHeader } from '@/components/layouts/dashboard-header'
import { OrganizationSwitcher } from '@/components/blocks/organization-switcher'

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ orgSlug?: string }>
}) {
  const session = await requireAuth().catch(() => redirect('/login'))

  const result = await getOrganizations()
  const organizations = result.success && result.data ? result.data : []

  const resolvedParams = await params
  const orgSlug = resolvedParams?.orgSlug

  return (
    <div className="flex h-screen overflow-hidden">
      <div className="flex flex-col">
        <div className="border-b p-3">
          <OrganizationSwitcher
            organizations={organizations}
            currentOrgSlug={orgSlug}
          />
        </div>
        <DashboardSidebar orgSlug={orgSlug} />
      </div>

      <div className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader user={session.user} />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  )
}
