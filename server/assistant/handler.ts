// Sentry's free questions: answers from the published portfolio only, with sources checked on the server.
// See docs/conception-assistant.md. Counted apart from the AI Lab (own IP quotas and neuron budget), on the same D1 base.
import type { AnswerSource, BrainNodeId } from '../../src/content/assistant'
import { ipHashes, readJson, refuseRequest, reply } from '../ai/http'
import { askGuard, askModel, cosine, embed, type AiBinding, type ChatMessage } from '../ai/model'
import { corpus, type Passage } from './corpus'
import { assistantInstructions, questionMessage } from './prompts'

type Statement = {
  bind(...values: (string | number)[]): Statement
  first<T>(): Promise<T | null>
  run(): Promise<{ meta: { changes: number } }>
}
export type AssistantEnv = {
  AI?: AiBinding
  LAB_DB?: { prepare(sql: string): Statement; batch(statements: Statement[]): Promise<unknown> }
  LAB_LIMITER?: { limit(input: { key: string }): Promise<{ success: boolean }> }
  LAB_IP_SECRET?: string
}
type Ready = Required<AssistantEnv>

/** Opened in production by Jérémie on 8 December 2026 (docs/conception-assistant.md, « Ouverture »). */
const OPEN_HOSTS = new Set(['www.jeremie-nagi.workers.dev', 'developpement-www.jeremie-nagi.workers.dev', 'localhost', '127.0.0.1'])
const HOUR_MS = 60 * 60 * 1000
const PROVIDER_QUOTA = 'AiError: 4006:'
const MAX_BODY_BYTES = 8192
export const MAX_QUESTION = 300
const MAX_HISTORY_ANSWER = 1200
const MAX_EXCHANGES = 2
const MAX_ANSWER = 1500
const RETRIEVED = 8
const EMBED_BATCH = 20
/** Provisional, to be confirmed by Jérémie. Measured on 8 December 2026: about 20 neurons a question (8 passages, answer, safeguard). With the Lab (5000 a day), below the free daily allocation. */
export const ASSISTANT_QUOTAS = { ip1h: 20, ip24h: 50, neuronsPerHour: 600, neuronsPer24h: 2000, reservedNeurons: 40 } as const

export type AskReply =
  | { outcome: 'answered'; answer: string; sources: AnswerSource[]; nodes: BrainNodeId[] }
  | { outcome: 'not-found' | 'blocked' }

// The corpus is embedded once per Worker instance; a failure is retried on the next question.
let corpusVectors: Promise<{ vectors: number[][]; neurons: number | null }> | null = null
const passageText = (p: Passage) => `${p.title}\n${p.text}`
async function embedCorpus(ai: AiBinding) {
  const batches = []
  for (let start = 0; start < corpus.length; start += EMBED_BATCH) batches.push(corpus.slice(start, start + EMBED_BATCH).map(passageText))
  const results = await Promise.all(batches.map(batch => embed(ai, batch)))
  return { vectors: results.flatMap(r => r.vectors), neurons: results.some(r => r.neurons === null) ? null : results.reduce((n, r) => n + r.neurons!, 0) }
}
export const resetCorpusVectors = () => { corpusVectors = null }

/** The closest passages to the question (and to the previous one, so a follow-up keeps its subject). */
async function retrieve(ai: AiBinding, query: string) {
  const fresh = !corpusVectors
  corpusVectors ??= embedCorpus(ai)
  let passages: Awaited<NonNullable<typeof corpusVectors>>
  try { passages = await corpusVectors } catch (error) { corpusVectors = null; throw error }
  const { vectors: [question], neurons } = await embed(ai, [query])
  const ranked = corpus.map((passage, index) => ({ passage, score: cosine(question!, passages.vectors[index]!) })).sort((a, b) => b.score - a.score)
  const spent = neurons === null || (fresh && passages.neurons === null) ? null : neurons + (fresh ? passages.neurons! : 0)
  return { passages: ranked.slice(0, RETRIEVED).map(r => r.passage), neurons: spent }
}

/** Splits the model's text from its last « SOURCES: » line and keeps only numbers it was really given. */
export function readAnswer(text: string, given: readonly Passage[]) {
  const match = /\n?[ \t*_]*SOURCES?[ \t*_]*:([^\n]*)\s*$/i.exec(text)
  const answer = (match ? text.slice(0, match.index) : text)// Markdown emphasis and headings only: « C# » and « snake_case » keep their characters.
    .replace(/\*\*|__|`/g, '').replace(/^#{1,6}\s+/gm, '').trim().slice(0, MAX_ANSWER)
  const cited = [...new Set((match?.[1] ?? '').match(/P\d+/gi) ?? [])]
    .map(label => given[Number(label.slice(1)) - 1])
    .filter((p): p is Passage => !!p)
  return { answer, cited }
}

const sourceKey = (s: AnswerSource) => s.kind === 'section' ? `section:${s.node}` : s.kind === 'project' ? `project:${s.slug}` : `credential:${s.id}`
const uniqueBy = <T,>(items: T[], key: (item: T) => string) => [...new Map(items.map(item => [key(item), item])).values()]

type Exchange = { question: string; answer: string }

/** The browser's history is untrusted: at most the last two exchanges, bounded, kept as data. */
function readHistory(input: unknown): Exchange[] | null {
  if (input === undefined) return []
  if (!Array.isArray(input) || input.length > MAX_EXCHANGES) return null
  const kept: Exchange[] = []
  for (const exchange of input as { question?: unknown; answer?: unknown }[]) {
    if (typeof exchange?.question !== 'string' || typeof exchange.answer !== 'string') return null
    if (exchange.question.length > MAX_QUESTION || exchange.answer.length > MAX_HISTORY_ANSWER) return null
    kept.push({ question: exchange.question, answer: exchange.answer })
  }
  return kept
}

/** The model hangs now and then (about 1 call in 7 past 20 s on 8 December 2026); one retry usually answers at once. */
async function withRetry<T>(call: () => Promise<T>) {
  try { return await call() } catch (error) {
    if (String(error).includes('timeout')) return call()
    throw error
  }
}

async function ask(request: Request, env: Ready, now: number) {
  const db = env.LAB_DB
  const body = await readJson(request, MAX_BODY_BYTES)
  const question = typeof body?.question === 'string' ? body.question.trim() : ''
  const history = readHistory(body?.history)
  if (!question || question.length > MAX_QUESTION || !history) return reply(400, { error: 'request' })

  const hour = Math.floor(now / HOUR_MS)
  const old = hour - 48
  await db.batch([
    db.prepare('DELETE FROM assistant_ip_usage WHERE rowid IN (SELECT rowid FROM assistant_ip_usage WHERE hour <= ? LIMIT 200)').bind(old),
    db.prepare('DELETE FROM assistant_budget_hours WHERE hour <= ?').bind(old),
  ])

  // Each reservation is one atomic statement, so concurrent questions cannot overrun a quota.
  const ips = await ipHashes(request, `${env.LAB_IP_SECRET}:assistant`, now)
  const used = 'SELECT COALESCE(SUM(count), 0) FROM assistant_ip_usage WHERE ip_hash IN (?, ?) AND hour > ?'
  const ipHeld = await db.prepare(`INSERT INTO assistant_ip_usage (ip_hash, hour, count) SELECT ?, ?, 1 WHERE (${used}) < ? AND (${used}) < ?
    ON CONFLICT (ip_hash, hour) DO UPDATE SET count = count + 1 RETURNING count`)
    .bind(ips.today, hour, ips.today, ips.yesterday, hour - 1, ASSISTANT_QUOTAS.ip1h, ips.today, ips.yesterday, hour - 24, ASSISTANT_QUOTAS.ip24h).first()
  if (!ipHeld) return reply(429, { outcome: 'quota', reason: 'ip' })
  const releaseIp = () => db.prepare('UPDATE assistant_ip_usage SET count = MAX(0, count - 1) WHERE ip_hash = ? AND hour = ?').bind(ips.today, hour).run()

  const spentSince = (hours: number) => `(SELECT COALESCE(SUM(neurons), 0) FROM assistant_budget_hours WHERE hour > ?1 - ${hours}) + ?2`
  const budgetHeld = await db.prepare(`INSERT INTO assistant_budget_hours (hour, neurons) SELECT ?1, ?2
    WHERE ${spentSince(1)} <= ?3 AND ${spentSince(24)} <= ?4
    ON CONFLICT (hour) DO UPDATE SET neurons = neurons + ?2 RETURNING neurons`)
    .bind(hour, ASSISTANT_QUOTAS.reservedNeurons, ASSISTANT_QUOTAS.neuronsPerHour, ASSISTANT_QUOTAS.neuronsPer24h).first()
  if (!budgetHeld) { await releaseIp(); return reply(503, { outcome: 'quota', reason: 'budget' }) }
  // An unknown cost keeps the whole reservation; a cost above it is added, so the budget is never undercounted.
  const settle = (spent: number | null) => db.prepare('UPDATE assistant_budget_hours SET neurons = MAX(0, neurons - ?) WHERE hour = ?')
    .bind(spent === null ? 0 : ASSISTANT_QUOTAS.reservedNeurons - spent, hour).run()
  let spent: number | null = 0
  const add = (neurons: number | null) => { spent = spent === null || neurons === null ? null : spent + neurons }

  try {
    const previous = history.at(-1)?.question
    const found = await retrieve(env.AI, previous ? `${previous}\n${question}` : question)
    add(found.neurons)
    // The earlier exchanges go in as data next to the question: as chat turns, their answers (without a sources
    // line) were copied, and a follow-up such as « Et en cybersécurité ? » lost its sources.
    const messages: ChatMessage[] = [
      { role: 'system', content: assistantInstructions },
      { role: 'user', content: questionMessage(question, found.passages, history) },
    ]
    const completion = await withRetry(() => askModel(env.AI, messages, { maxTokens: 350, temperature: 0.2 }))
    add(completion.neurons)
    const { answer, cited } = readAnswer(completion.text, found.passages)
    // An answer that cites nothing it was given is not published: the visitor gets the honest « not in the portfolio ».
    if (!answer || !cited.length) { await settle(spent); return reply(200, { outcome: 'not-found' } satisfies AskReply) }
    const guard = await withRetry(() => askGuard(env.AI, question, answer))
    add(guard.neurons)
    await settle(spent)
    if (!guard.allowed) return reply(200, { outcome: 'blocked' } satisfies AskReply)
    return reply(200, {
      outcome: 'answered',
      answer,
      sources: uniqueBy(cited.map(p => p.source), sourceKey),
      nodes: [...new Set(cited.map(p => p.node))],
    } satisfies AskReply)
  } catch (error) {
    // A provider failure is not the visitor's question: it is not counted, but neurons already used stay counted.
    await Promise.all([releaseIp(), settle(spent)])
    if (String(error).includes(PROVIDER_QUOTA)) return reply(503, { outcome: 'quota', reason: 'provider' })
    return reply(503, { outcome: 'unavailable' })
  }
}

export async function handleAssistantRequest(request: Request, env: AssistantEnv, now = Date.now()): Promise<Response> {
  const url = new URL(request.url)
  const refused = refuseRequest(request, url, OPEN_HOSTS)
  if (refused) return refused
  if (!env.AI || !env.LAB_DB || !env.LAB_LIMITER || !env.LAB_IP_SECRET) return reply(503, { available: false })
  const ready = env as Ready
  try {
    const { today } = await ipHashes(request, `${ready.LAB_IP_SECRET}:assistant`, now)
    if (!(await ready.LAB_LIMITER.limit({ key: `assistant:${today}` })).success) return reply(429, { outcome: 'quota', reason: 'rate' })
    if (url.pathname === '/api/assistant/status') return reply(200, { available: true })
    if (url.pathname === '/api/assistant/ask') return await ask(request, ready, now)
    return reply(404, {})
  } catch {
    // Neither questions nor database errors are exposed or logged.
    return reply(503, { available: false })
  }
}
