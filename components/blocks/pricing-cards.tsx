'use client'

import { PLANS, type PlanKey } from '@/lib/stripe/config'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Check } from 'lucide-react'
import Link from 'next/link'

interface PricingCardsProps {
  interval: 'month' | 'year'
}

export function PricingCards({ interval }: PricingCardsProps) {
  const planEntries = Object.entries(PLANS) as [
    PlanKey,
    (typeof PLANS)[PlanKey],
  ][]

  return (
    <div className="mt-16 grid gap-6 md:grid-cols-3">
      {planEntries.map(([key, plan]) => {
        const price =
          interval === 'month' ? plan.monthlyPrice : plan.annualPrice
        const isPopular = key === 'pro'

        return (
          <Card
            key={key}
            className={`relative flex flex-col ${isPopular ? 'border-primary shadow-lg' : ''}`}
          >
            {isPopular && (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                Most Popular
              </Badge>
            )}
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">
                  ${interval === 'year' ? Math.round(price / 12) : price}
                </span>
                {price > 0 && (
                  <span className="text-muted-foreground">/month</span>
                )}
                {interval === 'year' && price > 0 && (
                  <p className="text-muted-foreground mt-1 text-sm">
                    ${price} billed annually
                  </p>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col">
              <ul className="flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-green-500" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className="mt-6 w-full"
                variant={isPopular ? 'default' : 'outline'}
              >
                <Link href="/login">
                  {price === 0 ? 'Get Started' : 'Start Free Trial'}
                </Link>
              </Button>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
