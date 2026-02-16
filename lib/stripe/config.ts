import Stripe from 'stripe'

let _stripe: Stripe | null = null

export function getStripe(): Stripe {
  if (!_stripe) {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error('STRIPE_SECRET_KEY is not configured')
    }
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      typescript: true,
    })
  }
  return _stripe
}

export const stripe = new Proxy({} as Stripe, {
  get(_, prop) {
    return (getStripe() as unknown as Record<string | symbol, unknown>)[prop]
  },
})

export type PlanKey = 'free' | 'pro' | 'enterprise'

export interface Plan {
  name: string
  description: string
  monthlyPrice: number
  annualPrice: number
  stripePriceIdMonthly?: string
  stripePriceIdYearly?: string
  features: string[]
}

export const PLANS: Record<PlanKey, Plan> = {
  free: {
    name: 'Free',
    description: 'Perfect for getting started',
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      '1 organization',
      '5 members',
      '10K AI tokens/month',
      'Basic support',
    ],
  },
  pro: {
    name: 'Pro',
    description: 'Best for growing teams',
    monthlyPrice: 29,
    annualPrice: 290,
    stripePriceIdMonthly: process.env.STRIPE_PRICE_ID_PRO_MONTHLY,
    stripePriceIdYearly: process.env.STRIPE_PRICE_ID_PRO_YEARLY,
    features: [
      'Unlimited orgs',
      'Unlimited members',
      '100K AI tokens/month',
      'Priority support',
      'Analytics',
    ],
  },
  enterprise: {
    name: 'Enterprise',
    description: 'For large organizations',
    monthlyPrice: 99,
    annualPrice: 990,
    stripePriceIdMonthly: process.env.STRIPE_PRICE_ID_ENTERPRISE_MONTHLY,
    stripePriceIdYearly: process.env.STRIPE_PRICE_ID_ENTERPRISE_YEARLY,
    features: [
      'Everything in Pro',
      'Unlimited AI tokens',
      'Custom integrations',
      'Dedicated support',
      'SLA',
    ],
  },
}
