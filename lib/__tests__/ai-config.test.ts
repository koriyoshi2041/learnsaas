import { describe, it, expect, vi } from 'vitest'

vi.mock('@ai-sdk/openai', () => ({
  openai: vi.fn((model: string) => ({ provider: 'openai', model })),
}))

vi.mock('@ai-sdk/anthropic', () => ({
  anthropic: vi.fn((model: string) => ({ provider: 'anthropic', model })),
}))

import {
  aiModels,
  DEFAULT_MODEL,
  MODEL_COSTS,
  calculateCost,
} from '@/lib/ai/config'
import type { AIModel } from '@/lib/ai/config'

describe('aiModels', () => {
  it('defines gpt-4o-mini model', () => {
    expect(aiModels['gpt-4o-mini']).toBeDefined()
  })

  it('defines gpt-4o model', () => {
    expect(aiModels['gpt-4o']).toBeDefined()
  })

  it('defines claude-sonnet model', () => {
    expect(aiModels['claude-sonnet']).toBeDefined()
  })
})

describe('DEFAULT_MODEL', () => {
  it('is set to gpt-4o-mini', () => {
    expect(DEFAULT_MODEL).toBe('gpt-4o-mini')
  })
})

describe('MODEL_COSTS', () => {
  it('defines costs for gpt-4o-mini', () => {
    const costs = MODEL_COSTS['gpt-4o-mini']
    expect(costs).toHaveProperty('input')
    expect(costs).toHaveProperty('output')
    expect(typeof costs.input).toBe('number')
    expect(typeof costs.output).toBe('number')
  })

  it('defines costs for gpt-4o', () => {
    const costs = MODEL_COSTS['gpt-4o']
    expect(costs).toHaveProperty('input')
    expect(costs).toHaveProperty('output')
    expect(typeof costs.input).toBe('number')
    expect(typeof costs.output).toBe('number')
  })

  it('defines costs for claude-sonnet', () => {
    const costs = MODEL_COSTS['claude-sonnet']
    expect(costs).toHaveProperty('input')
    expect(costs).toHaveProperty('output')
    expect(typeof costs.input).toBe('number')
    expect(typeof costs.output).toBe('number')
  })

  it('gpt-4o-mini is cheaper than gpt-4o', () => {
    expect(MODEL_COSTS['gpt-4o-mini'].input).toBeLessThan(
      MODEL_COSTS['gpt-4o'].input
    )
    expect(MODEL_COSTS['gpt-4o-mini'].output).toBeLessThan(
      MODEL_COSTS['gpt-4o'].output
    )
  })

  it('all costs are positive numbers', () => {
    const modelKeys: AIModel[] = ['gpt-4o-mini', 'gpt-4o', 'claude-sonnet']
    for (const key of modelKeys) {
      expect(MODEL_COSTS[key].input).toBeGreaterThan(0)
      expect(MODEL_COSTS[key].output).toBeGreaterThan(0)
    }
  })
})

describe('calculateCost', () => {
  it('calculates cost for gpt-4o-mini correctly', () => {
    const result = calculateCost('gpt-4o-mini', 1_000_000, 1_000_000)
    expect(result).toBe(15 + 60)
  })

  it('calculates cost for gpt-4o correctly', () => {
    const result = calculateCost('gpt-4o', 1_000_000, 1_000_000)
    expect(result).toBe(250 + 1000)
  })

  it('calculates cost for claude-sonnet correctly', () => {
    const result = calculateCost('claude-sonnet', 1_000_000, 1_000_000)
    expect(result).toBe(300 + 1500)
  })

  it('returns 0 when both token counts are zero', () => {
    const result = calculateCost('gpt-4o-mini', 0, 0)
    expect(result).toBe(0)
  })

  it('returns 0 for input cost when prompt tokens are zero', () => {
    const result = calculateCost('gpt-4o-mini', 0, 1_000_000)
    expect(result).toBe(60)
  })

  it('returns 0 for output cost when completion tokens are zero', () => {
    const result = calculateCost('gpt-4o-mini', 1_000_000, 0)
    expect(result).toBe(15)
  })

  it('scales linearly with token count', () => {
    const halfMillion = calculateCost('gpt-4o', 500_000, 500_000)
    const oneMillion = calculateCost('gpt-4o', 1_000_000, 1_000_000)
    expect(oneMillion).toBeCloseTo(halfMillion * 2)
  })

  it('handles small token counts', () => {
    const result = calculateCost('gpt-4o-mini', 1000, 1000)
    const expected = (1000 / 1_000_000) * 15 + (1000 / 1_000_000) * 60
    expect(result).toBeCloseTo(expected)
  })
})
