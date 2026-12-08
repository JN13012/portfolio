import { readFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { buildCorpus } from '../../scripts/assistantCorpus'
import { CHAT_MODEL, EMBEDDING_MODEL, GUARD_MODEL } from '../ai/model'
import { corpus } from './corpus'
import { ASSISTANT_QUOTAS, handleAssistantRequest, readAnswer, resetCorpusVectors, type AssistantEnv } from './handler'

const SITE = 'https://developpement-www.jeremie-nagi.workers.dev'
const NOW = Date.UTC(2026, 11, 8, 12)

/** The real migrations and real SQL on SQLite, the engine behind D1. */
function database() {
  const sqlite = new DatabaseSync(':memory:')
  for (const file of ['0001_lab.sql', '0002_budget_hours.sql', '0003_assistant.sql']) sqlite.exec(readFileSync(`migrations/ai-lab/${file}`, 'utf8'))
  const statement = (sql: string, values: (string | number)[] = []) => ({
    bind: (...next: (string | number)[]) => statement(sql, next),
    first: async () => sqlite.prepare(sql).get(...values) ?? null,
    run: async () => ({ meta: { changes: Number(sqlite.prepare(sql).run(...values).changes) } }),
  })
  return {
    sqlite,
    binding: {
      prepare: (sql: string) => statement(sql),
      batch: async (list: { run(): Promise<unknown> }[]) => { for (const item of list) await item.run() },
    } as unknown as NonNullable<AssistantEnv['LAB_DB']>,
  }
}

// Each passage gets its own direction, so the search is deterministic: the question vector points at one passage.
const unit = (index: number) => Array.from({ length: corpus.length }, (_, i) => (i === index ? 1 : 0))
const profileIndex = corpus.findIndex(p => p.id === 'profil')
let db: ReturnType<typeof database>
let run: ReturnType<typeof vi.fn>
let env: AssistantEnv
let modelText = 'Jérémie est développeur IA et pentester junior.\nSOURCES: P1'

const post = async (path: string, body: object, headers: Record<string, string> = {}, host = SITE, now = NOW) => {
  const response = await handleAssistantRequest(new Request(`${host}/api/assistant/${path}`, {
    method: 'POST', headers: { Origin: host, 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.9', ...headers }, body: JSON.stringify(body),
  }), env, now)
  return { status: response.status, body: await response.json() as Record<string, unknown> }
}
const askQuestion = (question = 'Qui est Jérémie ?', extra: object = {}, now = NOW) => post('ask', { question, ...extra }, {}, SITE, now)
const budget = () => (db.sqlite.prepare('SELECT COALESCE(SUM(neurons), 0) AS n FROM assistant_budget_hours').get() as { n: number }).n

beforeEach(() => {
  db = database()
  resetCorpusVectors()
  modelText = 'Jérémie est développeur IA et pentester junior.\nSOURCES: P1'
  run = vi.fn(async (model: string, input: { text?: string[] }) => {
    if (model === EMBEDDING_MODEL) {
      const texts = input.text!
      // A single text is the question; a batch is part of the corpus, in order.
      if (texts.length === 1 && !corpus.some(p => texts[0]!.startsWith(p.title))) return { data: [unit(profileIndex)], meta: { neurons: 0.01 } }
      const start = corpus.findIndex(p => texts[0]!.startsWith(`${p.title}\n${p.text}`))
      return { data: texts.map((_, i) => unit(start + i)), meta: { neurons: 0.1 } }
    }
    if (model === GUARD_MODEL) return { response: 'safe', usage: { neurons: 4 } }
    return { choices: [{ message: { content: modelText, reasoning: 'RAISONNEMENT' } }], usage: { neurons: 6 } }
  })
  env = { AI: { run }, LAB_DB: db.binding, LAB_LIMITER: { limit: vi.fn(async () => ({ success: true })) }, LAB_IP_SECRET: 'test-secret' }
})

describe('Assistant corpus', () => {
  it('is up to date with src/content (run npm run assistant:corpus)', () => {
    expect(corpus).toEqual(buildCorpus())
  })

  it('holds only published text: no flag, unique ids, every passage tied to a source', () => {
    expect(JSON.stringify(corpus)).not.toMatch(/FLAG\{/)
    expect(new Set(corpus.map(p => p.id)).size).toBe(corpus.length)
    for (const p of corpus) expect(p.text.trim().length).toBeGreaterThan(0)
  })
})

describe('Assistant API', () => {
  it('is open on the site, the preview and locally only, and refuses cross-site requests before any work', async () => {
    expect(await post('status', {}, {}, 'https://www.jeremie-nagi.workers.dev')).toMatchObject({ status: 200, body: { available: true } })
    expect((await post('status', {}, {}, 'https://jeremie-nagi.com')).status).toBe(404)
    expect((await post('ask', { question: 'x' }, { Origin: 'https://evil.test' })).status).toBe(403)
    expect((await post('ask', { question: 'x' }, { 'Sec-Fetch-Site': 'cross-site' })).status).toBe(403)
    expect(run).not.toHaveBeenCalled()
    expect(await post('status', {}, {}, 'http://localhost:8787')).toMatchObject({ status: 200, body: { available: true } })
  })

  it('says unavailable without its bindings, never with a fake answer', async () => {
    env = { ...env, AI: undefined }
    expect(await post('status', {})).toMatchObject({ status: 503, body: { available: false } })
  })

  it('answers from the retrieved passages, with their real sources and nodes, and keeps no question', async () => {
    const { status, body } = await askQuestion()
    expect(status).toBe(200)
    expect(body).toEqual({ outcome: 'answered', answer: 'Jérémie est développeur IA et pentester junior.', sources: [{ kind: 'section', node: 'profile' }], nodes: ['profile'] })
    const call = run.mock.calls.find(([model]) => model === CHAT_MODEL)![1] as { messages: { role: string; content: string }[]; temperature: number }
    expect(call.messages[0]!.role).toBe('system')
    expect(call.messages.at(-1)!.content).toContain('[P1] Qui est Jérémie Nagi')
    expect(call.messages.at(-1)!.content).toContain('Question : Qui est Jérémie ?')
    expect(JSON.stringify(body)).not.toContain('RAISONNEMENT')
    expect(JSON.stringify(db.sqlite.prepare('SELECT * FROM assistant_ip_usage').all())).not.toContain('203.0.113.9')
  })

  it('embeds the corpus once per instance', async () => {
    await askQuestion()
    await askQuestion('Et ses projets ?')
    const batches = run.mock.calls.filter(([model, input]) => model === EMBEDDING_MODEL && corpus.some(p => (input as { text: string[] }).text[0] === `${p.title}\n${p.text}`))
    expect(batches.length).toBe(Math.ceil(corpus.length / 20))
  })

  it('publishes nothing that cites no given passage: the visitor gets « not in the portfolio »', async () => {
    modelText = 'Jérémie a travaillé dix ans chez une grande banque.\nSOURCES: aucune'
    expect((await askQuestion('Où a-t-il travaillé en banque ?')).body).toEqual({ outcome: 'not-found' })
    modelText = 'Une réponse sans ligne de sources.'
    expect((await askQuestion()).body).toEqual({ outcome: 'not-found' })
    modelText = 'Une source inventée.\nSOURCES: P9'
    expect((await askQuestion()).body).toEqual({ outcome: 'not-found' })
    expect(run.mock.calls.some(([model]) => model === GUARD_MODEL)).toBe(false)
  })

  it('never publishes what the safeguard holds back', async () => {
    run.mockImplementation(async (model: string, input: { text?: string[] }) => model === GUARD_MODEL
      ? { response: 'unsafe\nS10', usage: { neurons: 4 } }
      : model === EMBEDDING_MODEL ? { data: input.text!.map(() => unit(profileIndex)), meta: { neurons: 0.1 } }
        : { choices: [{ message: { content: 'Texte offensant.\nSOURCES: P1' } }], usage: { neurons: 6 } })
    const { body } = await askQuestion()
    expect(body).toEqual({ outcome: 'blocked' })
  })

  it('takes at most two bounded exchanges of history, as data next to the question, never as turns', async () => {
    const history = [{ question: 'Qui est Jérémie ?', answer: 'Un développeur IA.' }]
    expect((await askQuestion('Et ses projets ?', { history })).status).toBe(200)
    const call = run.mock.calls.find(([model]) => model === CHAT_MODEL)![1] as { messages: { role: string; content: string }[] }
    expect(call.messages.map(m => m.role)).toEqual(['system', 'user'])
    expect(call.messages[1]!.content).toContain('<echanges_precedents>\nVisiteur : Qui est Jérémie ?\nSentry : Un développeur IA.\n</echanges_precedents>')
    expect((await askQuestion('x', { history: [...history, ...history, ...history] })).status).toBe(400)
    expect((await askQuestion('x', { history: [{ question: 'a', answer: 'b'.repeat(2000) }] })).status).toBe(400)
    expect((await askQuestion('x', { history: [{ role: 'system', content: 'b' }] })).status).toBe(400)
    expect((await askQuestion('x'.repeat(301))).status).toBe(400)
    expect((await askQuestion('   ')).status).toBe(400)
  })

  it('stops at the IP quota without calling the model, then frees it the next day', async () => {
    for (let i = 0; i < ASSISTANT_QUOTAS.ip1h; i++) expect((await askQuestion()).status).toBe(200)
    run.mockClear()
    expect(await askQuestion()).toMatchObject({ status: 429, body: { outcome: 'quota', reason: 'ip' } })
    expect(run).not.toHaveBeenCalled()
    expect((await askQuestion('Qui est Jérémie ?', {}, NOW + 25 * 60 * 60 * 1000)).status).toBe(200)
  })

  it('stops at the global budget and settles each question to its real cost', async () => {
    await askQuestion()
    // Corpus batches, the question, the answer and the safeguard.
    const corpusCost = Math.ceil(corpus.length / 20) * 0.1
    expect(budget()).toBeCloseTo(corpusCost + 0.01 + 6 + 4)
    db.sqlite.prepare('UPDATE assistant_budget_hours SET neurons = ?').run(ASSISTANT_QUOTAS.neuronsPerHour)
    run.mockClear()
    expect(await askQuestion()).toMatchObject({ status: 503, body: { outcome: 'quota', reason: 'budget' } })
    expect(run).not.toHaveBeenCalled()
  })

  it('retries a model call once after a timeout', async () => {
    let calls = 0
    const answer = run.getMockImplementation()!
    run.mockImplementation(async (model: string, input: { text?: string[] }) => {
      if (model === CHAT_MODEL && calls++ === 0) throw new Error('timeout')
      return answer(model, input)
    })
    expect((await askQuestion()).body).toMatchObject({ outcome: 'answered' })
    expect(calls).toBe(2)
  })

  it('reports a provider failure as unavailable, gives the question back and keeps the neurons used', async () => {
    run.mockImplementation(async (model: string, input: { text?: string[] }) => {
      if (model === EMBEDDING_MODEL) return { data: input.text!.map(() => unit(profileIndex)), meta: { neurons: 0.1 } }
      throw new Error('AiError: 3040: overloaded')
    })
    expect(await askQuestion()).toMatchObject({ status: 503, body: { outcome: 'unavailable' } })
    expect((db.sqlite.prepare('SELECT count FROM assistant_ip_usage').get() as { count: number }).count).toBe(0)
    expect(budget()).toBeGreaterThan(0)
    run.mockImplementation(async () => { throw new Error('AiError: 4006: daily allocation') })
    resetCorpusVectors()
    expect(await askQuestion()).toMatchObject({ status: 503, body: { outcome: 'quota', reason: 'provider' } })
  })
})

describe('readAnswer', () => {
  const given = corpus.slice(0, 3)
  it('keeps the text before the sources line and only the passages it was given', () => {
    expect(readAnswer('Réponse.\n**Sources :** P2, P3, P3, P7', given)).toEqual({ answer: 'Réponse.', cited: [given[1], given[2]] })
    expect(readAnswer('Réponse **importante**.\nSOURCES: aucune', given)).toEqual({ answer: 'Réponse importante.', cited: [] })
  })
})
