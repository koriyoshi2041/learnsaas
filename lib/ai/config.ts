import { openai } from '@ai-sdk/openai'
import { anthropic } from '@ai-sdk/anthropic'

export const aiModels = {
  'gpt-4o-mini': openai('gpt-4o-mini'),
  'gpt-4o': openai('gpt-4o'),
  'claude-sonnet': anthropic('claude-sonnet-4-5-20250929'),
} as const

export type AIModel = keyof typeof aiModels

export const DEFAULT_MODEL: AIModel = 'gpt-4o-mini'

export const MODEL_COSTS: Record<AIModel, { input: number; output: number }> = {
  'gpt-4o-mini': { input: 15, output: 60 }, // cents per 1M tokens
  'gpt-4o': { input: 250, output: 1000 },
  'claude-sonnet': { input: 300, output: 1500 },
}

export function calculateCost(
  model: AIModel,
  promptTokens: number,
  completionTokens: number
): number {
  const costs = MODEL_COSTS[model]
  const inputCost = (promptTokens / 1_000_000) * costs.input
  const outputCost = (completionTokens / 1_000_000) * costs.output
  return inputCost + outputCost
}
