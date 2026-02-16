'use server'

import { z } from 'zod'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { organizations } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import {
  createCheckoutSession,
  createBillingPortalSession,
} from '@/lib/stripe/checkout'
import type { PlanKey } from '@/lib/stripe/config'

const createCheckoutSchema = z.object({
  orgId: z.string().uuid(),
  planKey: z.enum(['pro', 'enterprise']),
  interval: z.enum(['month', 'year']),
})

const manageBillingSchema = z.object({
  orgId: z.string().uuid(),
})

export async function createCheckout(
  orgId: string,
  planKey: PlanKey,
  interval: 'month' | 'year'
): Promise<{ url?: string; error?: string }> {
  try {
    const session = await auth()

    if (!session || !session.user || !session.user.email) {
      return { error: 'Unauthorized' }
    }

    const validated = createCheckoutSchema.parse({
      orgId,
      planKey,
      interval,
    })

    const [org] = await db
      .select()
      .from(organizations)
      .where(eq(organizations.id, validated.orgId))
      .limit(1)

    if (!org) {
      return { error: 'Organization not found' }
    }

    const url = await createCheckoutSession(
      validated.orgId,
      session.user.email,
      validated.planKey,
      validated.interval
    )

    return { url }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: 'Invalid input data' }
    }

    const err = error as Error
    console.error('Error creating checkout session:', err.message)
    return { error: 'Failed to create checkout session' }
  }
}

export async function manageBilling(
  orgId: string
): Promise<{ url?: string; error?: string }> {
  try {
    const session = await auth()

    if (!session || !session.user) {
      return { error: 'Unauthorized' }
    }

    const validated = manageBillingSchema.parse({ orgId })

    const [org] = await db
      .select()
      .from(organizations)
      .where(eq(organizations.id, validated.orgId))
      .limit(1)

    if (!org) {
      return { error: 'Organization not found' }
    }

    if (!org.stripeCustomerId) {
      return { error: 'No billing account found' }
    }

    const url = await createBillingPortalSession(org.stripeCustomerId)

    return { url }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: 'Invalid input data' }
    }

    const err = error as Error
    console.error('Error creating billing portal session:', err.message)
    return { error: 'Failed to create billing portal session' }
  }
}
