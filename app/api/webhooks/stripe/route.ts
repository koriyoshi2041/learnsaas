import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe/config'
import { db } from '@/lib/db'
import { organizations, webhookEvents } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import type Stripe from 'stripe'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get('stripe-signature')

  if (!signature) {
    return NextResponse.json(
      { error: 'Missing stripe-signature header' },
      { status: 400 }
    )
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  if (!webhookSecret) {
    console.error('STRIPE_WEBHOOK_SECRET is not configured')
    return NextResponse.json(
      { error: 'Webhook secret not configured' },
      { status: 500 }
    )
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
  } catch (err) {
    const error = err as Error
    console.error('Webhook signature verification failed:', error.message)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  try {
    const [existingEvent] = await db
      .select()
      .from(webhookEvents)
      .where(eq(webhookEvents.eventId, event.id))
      .limit(1)

    if (existingEvent) {
      return NextResponse.json({ received: true, duplicate: true })
    }

    await db.insert(webhookEvents).values({
      provider: 'stripe',
      eventId: event.id,
      eventType: event.type,
      payload: event.data.object as unknown,
      processed: false,
    })

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        const orgId = session.metadata?.organizationId
        const planKey = session.metadata?.planKey as
          | 'free'
          | 'pro'
          | 'enterprise'
          | undefined

        if (
          orgId &&
          planKey &&
          (planKey === 'free' || planKey === 'pro' || planKey === 'enterprise')
        ) {
          await db
            .update(organizations)
            .set({
              plan: planKey,
              stripeSubscriptionId: session.subscription as string,
            })
            .where(eq(organizations.id, orgId))
        }
        break
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription
        const customerId = subscription.customer as string

        const [org] = await db
          .select()
          .from(organizations)
          .where(eq(organizations.stripeCustomerId, customerId))
          .limit(1)

        if (org) {
          await db
            .update(organizations)
            .set({
              stripeSubscriptionId: subscription.id,
            })
            .where(eq(organizations.id, org.id))
        }
        break
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        const customerId = subscription.customer as string

        const [org] = await db
          .select()
          .from(organizations)
          .where(eq(organizations.stripeCustomerId, customerId))
          .limit(1)

        if (org) {
          await db
            .update(organizations)
            .set({
              plan: 'free',
              stripeSubscriptionId: null,
            })
            .where(eq(organizations.id, org.id))
        }
        break
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice
        console.error('Payment failed for invoice:', invoice.id, {
          customer: invoice.customer,
          amount: invoice.amount_due,
        })
        break
      }

      default:
        break
    }

    await db
      .update(webhookEvents)
      .set({ processed: true })
      .where(eq(webhookEvents.eventId, event.id))

    return NextResponse.json({ received: true })
  } catch (err) {
    const error = err as Error
    console.error('Error processing webhook:', error.message)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}
