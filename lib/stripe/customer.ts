import { db } from '@/lib/db'
import { organizations } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { stripe } from './config'

export async function getOrCreateStripeCustomer(
  orgId: string,
  email: string
): Promise<string> {
  const [org] = await db
    .select()
    .from(organizations)
    .where(eq(organizations.id, orgId))
    .limit(1)

  if (!org) {
    throw new Error('Organization not found')
  }

  if (org.stripeCustomerId) {
    return org.stripeCustomerId
  }

  const customer = await stripe.customers.create({
    email,
    metadata: {
      organizationId: orgId,
    },
  })

  await db
    .update(organizations)
    .set({ stripeCustomerId: customer.id })
    .where(eq(organizations.id, orgId))

  return customer.id
}
