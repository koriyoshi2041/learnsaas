import { db } from '@/lib/db'
import { usageTracking } from '@/lib/db/schema'
import { calculateCost, type AIModel } from './config'
import { eq, sql, and, gte } from 'drizzle-orm'

export async function trackAIUsage(params: {
  organizationId: string
  userId: string
  model: AIModel
  promptTokens: number
  completionTokens: number
}) {
  const { organizationId, userId, model, promptTokens, completionTokens } =
    params

  const costCents = Math.round(
    calculateCost(model, promptTokens, completionTokens)
  )
  const totalTokens = promptTokens + completionTokens

  await db.insert(usageTracking).values({
    organizationId,
    userId,
    feature: 'ai-chat',
    model,
    promptTokens,
    completionTokens,
    totalTokens,
    costCents,
  })
}

export async function getMonthlyUsage(organizationId: string) {
  const startOfMonth = new Date()
  startOfMonth.setDate(1)
  startOfMonth.setHours(0, 0, 0, 0)

  const result = await db
    .select({
      totalPromptTokens: sql<number>`sum(${usageTracking.promptTokens})`,
      totalCompletionTokens: sql<number>`sum(${usageTracking.completionTokens})`,
      totalCostCents: sql<number>`sum(${usageTracking.costCents})`,
    })
    .from(usageTracking)
    .where(
      and(
        eq(usageTracking.organizationId, organizationId),
        gte(usageTracking.createdAt, startOfMonth)
      )
    )

  return {
    totalPromptTokens: result[0]?.totalPromptTokens || 0,
    totalCompletionTokens: result[0]?.totalCompletionTokens || 0,
    totalCostCents: result[0]?.totalCostCents || 0,
  }
}
