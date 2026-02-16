import { NextRequest } from 'next/server'
import { streamText } from 'ai'
import { z } from 'zod'
import { aiModels, type AIModel, DEFAULT_MODEL } from '@/lib/ai/config'
import { checkAIRateLimit } from '@/lib/ai/rate-limiter'
import { trackAIUsage } from '@/lib/ai/usage-tracker'
import { auth } from '@/lib/auth'

const requestSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(['user', 'assistant', 'system']),
      content: z.string(),
    })
  ),
  model: z.string().optional(),
  organizationId: z.string().uuid(),
})

export async function POST(req: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return new Response('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const {
      messages,
      model: requestedModel,
      organizationId,
    } = requestSchema.parse(body)

    const model = (requestedModel as AIModel) || DEFAULT_MODEL

    if (!aiModels[model]) {
      return new Response('Invalid model', { status: 400 })
    }

    const rateLimitKey = `${organizationId}:${session.user.id}`
    const allowed = await checkAIRateLimit(rateLimitKey)

    if (!allowed) {
      return new Response('Rate limit exceeded', { status: 429 })
    }

    const result = streamText({
      model: aiModels[model],
      messages,
      onFinish: async ({ usage }) => {
        if (usage && session.user) {
          await trackAIUsage({
            organizationId,
            userId: session.user.id as string,
            model,
            promptTokens: usage.inputTokens ?? 0,
            completionTokens: usage.outputTokens ?? 0,
          })
        }
      },
    })

    return result.toTextStreamResponse()
  } catch (error) {
    if (error instanceof z.ZodError) {
      return new Response('Invalid request', { status: 400 })
    }

    console.error('AI chat error:', error)
    return new Response('Internal server error', { status: 500 })
  }
}
