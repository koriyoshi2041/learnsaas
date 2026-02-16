'use client'

import { useState } from 'react'
import { PricingCards } from '@/components/blocks/pricing-cards'

export default function PricingPage() {
  const [interval, setInterval] = useState<'month' | 'year'>('month')

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">
          Simple, Transparent Pricing
        </h1>
        <p className="text-muted-foreground mt-4 text-lg">
          Choose the plan that works best for your team.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            onClick={() => setInterval('month')}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              interval === 'month'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setInterval('year')}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
              interval === 'year'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Yearly
            <span className="ml-1 text-xs text-green-500">Save 17%</span>
          </button>
        </div>
      </div>

      <PricingCards interval={interval} />
    </div>
  )
}
