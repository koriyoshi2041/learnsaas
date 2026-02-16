'use client'

import { useState, useTransition } from 'react'
import { createCheckout, manageBilling } from '@/actions/billing'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import type { PlanKey } from '@/lib/stripe/config'

interface BillingActionsProps {
  organizationId: string
  currentPlan: PlanKey
}

export function BillingActions({
  organizationId,
  currentPlan,
}: BillingActionsProps) {
  const [isPending, startTransition] = useTransition()
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null)

  const handleUpgrade = (planKey: PlanKey, interval: 'month' | 'year') => {
    setLoadingPlan(`${planKey}-${interval}`)
    startTransition(async () => {
      try {
        const result = await createCheckout(organizationId, planKey, interval)

        if (result.error) {
          toast.error(result.error)
          return
        }

        if (result.url) {
          window.location.href = result.url
        }
      } catch {
        toast.error('Failed to start checkout process')
      } finally {
        setLoadingPlan(null)
      }
    })
  }

  const handleManageBilling = () => {
    setLoadingPlan('manage')
    startTransition(async () => {
      try {
        const result = await manageBilling(organizationId)

        if (result.error) {
          toast.error(result.error)
          return
        }

        if (result.url) {
          window.location.href = result.url
        }
      } catch {
        toast.error('Failed to open billing portal')
      } finally {
        setLoadingPlan(null)
      }
    })
  }

  if (currentPlan === 'free') {
    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Upgrade Your Plan</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border p-6">
            <h4 className="text-xl font-bold">Pro</h4>
            <p className="mt-2 text-3xl font-bold">$29/mo</p>
            <p className="text-muted-foreground mt-1 text-sm">or $290/year</p>
            <div className="mt-4 space-y-2">
              <Button
                onClick={() => handleUpgrade('pro', 'month')}
                disabled={isPending}
                className="w-full"
              >
                {loadingPlan === 'pro-month' ? 'Processing...' : 'Monthly'}
              </Button>
              <Button
                onClick={() => handleUpgrade('pro', 'year')}
                disabled={isPending}
                variant="outline"
                className="w-full"
              >
                {loadingPlan === 'pro-year' ? 'Processing...' : 'Yearly'}
              </Button>
            </div>
          </div>

          <div className="rounded-lg border p-6">
            <h4 className="text-xl font-bold">Enterprise</h4>
            <p className="mt-2 text-3xl font-bold">$99/mo</p>
            <p className="text-muted-foreground mt-1 text-sm">or $990/year</p>
            <div className="mt-4 space-y-2">
              <Button
                onClick={() => handleUpgrade('enterprise', 'month')}
                disabled={isPending}
                className="w-full"
              >
                {loadingPlan === 'enterprise-month'
                  ? 'Processing...'
                  : 'Monthly'}
              </Button>
              <Button
                onClick={() => handleUpgrade('enterprise', 'year')}
                disabled={isPending}
                variant="outline"
                className="w-full"
              >
                {loadingPlan === 'enterprise-year' ? 'Processing...' : 'Yearly'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Manage Subscription</h3>
      <Button
        onClick={handleManageBilling}
        disabled={isPending}
        variant="outline"
      >
        {loadingPlan === 'manage' ? 'Opening portal...' : 'Manage Subscription'}
      </Button>
    </div>
  )
}
