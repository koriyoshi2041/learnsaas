import { openai } from '@ai-sdk/openai'
import { embed } from 'ai'
import { db } from '@/lib/db'
import { documents } from '@/lib/db/schema'
import { sql } from 'drizzle-orm'

export async function generateEmbedding(text: string): Promise<number[]> {
  const { embedding } = await embed({
    model: openai.embedding('text-embedding-3-small'),
    value: text,
  })

  return embedding
}

export async function storeDocument(params: {
  organizationId: string
  title: string
  content: string
}) {
  const { organizationId, title, content } = params
  const embedding = await generateEmbedding(content)

  const [doc] = await db
    .insert(documents)
    .values({
      organizationId,
      title,
      content,
      embedding,
    })
    .returning()

  return doc
}

export async function findSimilarDocuments(params: {
  organizationId: string
  query: string
  limit?: number
}) {
  const { organizationId, query, limit = 5 } = params
  const queryEmbedding = await generateEmbedding(query)
  const embeddingStr = `[${queryEmbedding.join(',')}]`

  const results = await db.execute(
    sql`
      SELECT id, title, content,
        1 - (embedding <=> ${embeddingStr}::vector) as similarity
      FROM documents
      WHERE organization_id = ${organizationId}
      ORDER BY embedding <=> ${embeddingStr}::vector
      LIMIT ${limit}
    `
  )

  return results.rows as Array<{
    id: string
    title: string
    content: string
    similarity: number
  }>
}
