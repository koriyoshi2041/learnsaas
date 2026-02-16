import { stripe } from './config'
import { PLANS, PlanKey } from './config'
import { getOrCreateStripeCustomer } from './customer'

export async function createCheckoutSession(
  orgId: string,
  email: string,
  planKey: PlanKey,
  interval: 'month' | 'year'
): Promise<string> {
  if (planKey === 'free') {
    throw new Error('Cannot create checkout session for free plan')
  }

  const plan = PLANS[planKey]
  const priceId =
    interval === 'month' ? plan.stripePriceIdMonthly : plan.stripePriceIdYearly

  if (!priceId) {
    throw new Error(`Price ID not configured for ${planKey} ${interval}ly plan`)
  }

  const customerId = await getOrCreateStripeCustomer(orgId, email)

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    payment_method_types: ['card', 'wechat_pay', 'alipay'],
    payment_method_options: {
      wechat_pay: {
        client: 'web',
      },
    },
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?checkout=success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?checkout=canceled`,
    metadata: {
      organizationId: orgId,
      planKey,
      interval,
    },
  })

  if (!session.url) {
    throw new Error('Failed to create checkout session URL')
  }

  return session.url
}

export async function createBillingPortalSession(
  customerId: string
): Promise<string> {
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
  })

  return session.url
}
