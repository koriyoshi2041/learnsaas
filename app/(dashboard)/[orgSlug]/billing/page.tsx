import { redirect } from 'next/navigation'
import { requireAuth } from '@/lib/auth/session'
import { getOrganizationBySlug } from '@/lib/auth/org-context'
import { getUserRole } from '@/lib/auth/rbac'
import { PLANS } from '@/lib/stripe/config'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Check } from 'lucide-react'
import { BillingActions } from '@/components/blocks/billing-actions'

export default async function BillingPage({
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

  const currentPlan = PLANS[org.plan]
  const canManageBilling = userRole === 'owner'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Billing</h1>
        <p className="text-muted-foreground">
          Manage your subscription and billing.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>
                You are on the {currentPlan.name} plan
              </CardDescription>
            </div>
            <Badge variant="default" className="px-4 py-1 text-lg">
              {currentPlan.name}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {currentPlan.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-500" />
                <span className="text-sm">{feature}</span>
              </li>
            ))}
          </ul>

          {canManageBilling && (
            <div className="mt-6">
              <BillingActions organizationId={org.id} currentPlan={org.plan} />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
