import { NextRequest } from 'next/server'
import { streamText } from 'ai'
import { z } from 'zod'
import { aiModels, DEFAULT_MODEL } from '@/lib/ai/config'
import { findSimilarDocuments } from '@/lib/ai/embeddings'
import { checkAIRateLimit } from '@/lib/ai/rate-limiter'
import { trackAIUsage } from '@/lib/ai/usage-tracker'
import { auth } from '@/lib/auth'

const requestSchema = z.object({
  query: z.string().min(1),
  organizationId: z.string().uuid(),
})

export async function POST(req: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return new Response('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const { query, organizationId } = requestSchema.parse(body)

    const rateLimitKey = `${organizationId}:${session.user.id}`
    const allowed = await checkAIRateLimit(rateLimitKey)

    if (!allowed) {
      return new Response('Rate limit exceeded', { status: 429 })
    }

    const relevantDocs = await findSimilarDocuments({
      organizationId,
      query,
      limit: 5,
    })

    const context = relevantDocs
      .map((doc) => `Title: ${doc.title}\nContent: ${doc.content}`)
      .join('\n\n---\n\n')

    const result = streamText({
      model: aiModels[DEFAULT_MODEL],
      messages: [
        {
          role: 'system',
          content: `You are a helpful assistant. Answer based on the following context. If unsure, say so.\n\nContext:\n${context}`,
        },
        {
          role: 'user',
          content: query,
        },
      ],
      onFinish: async ({ usage }) => {
        if (usage && session.user) {
          await trackAIUsage({
            organizationId,
            userId: session.user.id as string,
            model: DEFAULT_MODEL,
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

    console.error('RAG error:', error)
    return new Response('Internal server error', { status: 500 })
  }
}
