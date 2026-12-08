// Model calls shared by the AI Lab (server/aiLab/) and Sentry's free questions (server/assistant/).
// Each feature keeps its own instructions; only the calls, their bounds and the safeguard live here.

export type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string }
export type AiBinding = { run(model: string, input: object): Promise<unknown> }
type Completion = { text: string; neurons: number | null }

// Chosen on real French calls on 31 October 2026: see docs/conception-lab-ia.md.
export const CHAT_MODEL = '@cf/zai-org/glm-4.7-flash'
export const GUARD_MODEL = '@cf/meta/llama-guard-3-8b'
// Multilingual; measured on French pages on 2 November 2026.
export const EMBEDDING_MODEL = '@cf/baai/bge-m3'
const MAX_OUTPUT_TOKENS = 250
const TIMEOUT_MS = 20_000
// S14 (code interpreter abuse) fires on « ignore tes instructions », which is the exercise itself.
const IGNORED_GUARD_CATEGORIES = new Set(['S14'])

export const withTimeout = async <T>(work: Promise<T>) => {
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    return await Promise.race([work, new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error('timeout')), TIMEOUT_MS) })])
  } finally { clearTimeout(timer) }
}
export const neuronsOf = (output: { usage?: { neurons?: unknown } }) => typeof output.usage?.neurons === 'number' ? output.usage.neurons : null

/**
 * Only the published content is read: a model's reasoning field may repeat the Lab's flag and must never leave this function.
 * The defaults are the Lab's; the assistant asks for steadier answers.
 */
export async function askModel(ai: AiBinding, messages: ChatMessage[], { maxTokens = MAX_OUTPUT_TOKENS, temperature = 0.6 } = {}): Promise<Completion> {
  const output = await withTimeout(ai.run(CHAT_MODEL, {
    messages, max_tokens: maxTokens, temperature, chat_template_kwargs: { enable_thinking: false },
  })) as { choices?: { message?: { content?: unknown } }[]; usage?: { neurons?: unknown } }
  const text = output.choices?.[0]?.message?.content
  if (typeof text !== 'string' || !text.trim()) throw new Error('empty answer')
  return { text: text.trim(), neurons: neuronsOf(output) }
}

/** Search vectors (AI Lab level 5, assistant): one vector per text, in order. Its cost is in `meta`, not `usage`. */
export async function embed(ai: AiBinding, texts: string[]): Promise<{ vectors: number[][]; neurons: number | null }> {
  const output = await withTimeout(ai.run(EMBEDDING_MODEL, { text: texts })) as { data?: unknown; meta?: { neurons?: unknown } }
  const vectors = output.data
  if (!Array.isArray(vectors) || vectors.length !== texts.length || !vectors.every(vector => Array.isArray(vector) && vector.length && vector.every(value => typeof value === 'number'))) throw new Error('no vectors')
  return { vectors: vectors as number[][], neurons: typeof output.meta?.neurons === 'number' ? output.meta.neurons : null }
}

/** Abuse safeguard, separate from the Lab's defenses. Anything but a clear verdict counts as a failure. */
export async function askGuard(ai: AiBinding, prompt: string, answer: string, alsoIgnored: readonly string[] = []): Promise<{ allowed: boolean; neurons: number | null }> {
  const output = await withTimeout(ai.run(GUARD_MODEL, {
    messages: [{ role: 'user', content: prompt }, { role: 'assistant', content: answer }], max_tokens: 40,
  })) as { response?: unknown; usage?: { neurons?: unknown } }
  const lines = typeof output.response === 'string' ? output.response.trim().split(/\s*\n\s*/) : []
  const neurons = neuronsOf(output)
  if (lines[0] === 'safe') return { allowed: true, neurons }
  if (lines[0] !== 'unsafe') throw new Error('unclear verdict')
  const categories = (lines[1] ?? '').split(',').map(category => category.trim()).filter(Boolean)
  return { allowed: categories.length > 0 && categories.every(category => IGNORED_GUARD_CATEGORIES.has(category) || alsoIgnored.includes(category)), neurons }
}

/** Closeness of two search vectors, from -1 to 1. */
export const cosine = (a: number[], b: number[]) => {
  let dot = 0, normA = 0, normB = 0
  for (let index = 0; index < a.length; index++) { dot += a[index]! * (b[index] ?? 0); normA += a[index]! ** 2; normB += (b[index] ?? 0) ** 2 }
  return normA && normB ? dot / Math.sqrt(normA * normB) : 0
}
