import { describe, it, expect } from 'vitest'
import { PLANS } from '@/lib/stripe/config'
import type { PlanKey } from '@/lib/stripe/config'

describe('PLANS', () => {
  const planKeys: PlanKey[] = ['free', 'pro', 'enterprise']

  it('has free, pro, and enterprise keys', () => {
    expect(Object.keys(PLANS)).toEqual(
      expect.arrayContaining(['free', 'pro', 'enterprise'])
    )
    expect(Object.keys(PLANS)).toHaveLength(3)
  })

  for (const key of planKeys) {
    describe(`${key} plan`, () => {
      it('has a name string', () => {
        expect(typeof PLANS[key].name).toBe('string')
        expect(PLANS[key].name.length).toBeGreaterThan(0)
      })

      it('has a description string', () => {
        expect(typeof PLANS[key].description).toBe('string')
        expect(PLANS[key].description.length).toBeGreaterThan(0)
      })

      it('has a numeric monthlyPrice', () => {
        expect(typeof PLANS[key].monthlyPrice).toBe('number')
      })

      it('has a numeric annualPrice', () => {
        expect(typeof PLANS[key].annualPrice).toBe('number')
      })

      it('has monthlyPrice >= 0', () => {
        expect(PLANS[key].monthlyPrice).toBeGreaterThanOrEqual(0)
      })

      it('has annualPrice >= 0', () => {
        expect(PLANS[key].annualPrice).toBeGreaterThanOrEqual(0)
      })

      it('has a features array', () => {
        expect(Array.isArray(PLANS[key].features)).toBe(true)
      })

      it('has at least one feature', () => {
        expect(PLANS[key].features.length).toBeGreaterThan(0)
      })

      it('features are all strings', () => {
        for (const feature of PLANS[key].features) {
          expect(typeof feature).toBe('string')
        }
      })
    })
  }
})

describe('free plan specifics', () => {
  it('has a monthlyPrice of 0', () => {
    expect(PLANS.free.monthlyPrice).toBe(0)
  })

  it('has an annualPrice of 0', () => {
    expect(PLANS.free.annualPrice).toBe(0)
  })

  it('does not have a stripePriceIdMonthly', () => {
    expect(PLANS.free.stripePriceIdMonthly).toBeUndefined()
  })

  it('does not have a stripePriceIdYearly', () => {
    expect(PLANS.free.stripePriceIdYearly).toBeUndefined()
  })
})

describe('pro plan specifics', () => {
  it('has a monthlyPrice greater than 0', () => {
    expect(PLANS.pro.monthlyPrice).toBeGreaterThan(0)
  })

  it('has an annualPrice greater than 0', () => {
    expect(PLANS.pro.annualPrice).toBeGreaterThan(0)
  })

  it('annual price offers a discount over 12x monthly', () => {
    expect(PLANS.pro.annualPrice).toBeLessThan(PLANS.pro.monthlyPrice * 12)
  })
})

describe('enterprise plan specifics', () => {
  it('has a monthlyPrice greater than pro', () => {
    expect(PLANS.enterprise.monthlyPrice).toBeGreaterThan(
      PLANS.pro.monthlyPrice
    )
  })

  it('has an annualPrice greater than pro', () => {
    expect(PLANS.enterprise.annualPrice).toBeGreaterThan(PLANS.pro.annualPrice)
  })

  it('annual price offers a discount over 12x monthly', () => {
    expect(PLANS.enterprise.annualPrice).toBeLessThan(
      PLANS.enterprise.monthlyPrice * 12
    )
  })
})
