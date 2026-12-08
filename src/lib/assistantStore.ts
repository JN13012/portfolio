// The assistant's conversation, shared by the chat window (site-wide, bottom right) and the hero
// network, which plays the answer being written. A tiny external store: no context provider needed.
// Free questions reach the real model (server/assistant/) only where the server says it is open.
import { useSyncExternalStore } from 'react'
import { brainNodes, type AnswerSource, type BrainNodeId, type PreparedAnswer } from '../content/assistant'
import { litNodes, QUESTION_MS, SEARCH_MS, type Run } from './brain'

/** A free question's answer from the model: always shown with its sources, or an honest failure. */
export type Generated =
  | { status: 'pending' }
  | { status: 'answered'; text: string; sources: AnswerSource[] }
  | { status: 'not-found' | 'blocked' | 'quota' | 'unavailable' }

type Exchange = {
  id: number
  question: string
  /** A prepared card; null for a free question. */
  answer: PreparedAnswer | null
  /** A free question sent to the model; null when the service is not open here. */
  generated: Generated | null
  node: BrainNodeId | null
  run: Run | null
}

/** `live` only after the server really answered that it is available. */
type Service = 'unknown' | 'checking' | 'live' | 'off'
type State = { open: boolean; exchanges: Exchange[]; service: Service }

const MAX_HISTORY = 2
const NODE_IDS = new Set<string>(brainNodes.map((n) => n.id))

let state: State = { open: false, exchanges: [], service: 'unknown' }
let nextId = 0
const listeners = new Set<() => void>()
const set = (patch: Partial<State>) => {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
}
const update = (id: number, patch: Partial<Exchange>) =>
  set({ exchanges: state.exchanges.map((x) => (x.id === id ? { ...x, ...patch } : x)) })

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const post = (path: string, body: object) => fetch(`/api/assistant/${path}`, {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
})

/** The last answered exchanges, for a follow-up question; failures and prepared cards are left out. */
const history = () => state.exchanges
  .flatMap((x) => (x.generated?.status === 'answered' ? [{ question: x.question, answer: x.generated.text }] : []))
  .slice(-MAX_HISTORY)

async function send(id: number, question: string) {
  const previous = history()
  try {
    const response = await post('ask', { question, history: previous })
    const body = await response.json().catch(() => ({})) as { outcome?: string; answer?: unknown; sources?: unknown; nodes?: unknown }
    if (body.outcome === 'answered' && typeof body.answer === 'string' && Array.isArray(body.sources)) {
      const nodes = Array.isArray(body.nodes) ? body.nodes.filter((n): n is BrainNodeId => NODE_IDS.has(n)) : []
      const sources = body.sources as AnswerSource[]
      // The model already read and searched: the network goes straight to writing, unless motion is reduced.
      const startedAt = reducedMotion() ? -Infinity : performance.now() - QUESTION_MS - SEARCH_MS
      update(id, {
        generated: { status: 'answered', text: body.answer, sources },
        run: { startedAt, chars: body.answer.length, lit: nodes.length ? nodes : litNodes(sources) },
      })
      return
    }
    const status = body.outcome === 'not-found' || body.outcome === 'blocked' || body.outcome === 'quota' ? body.outcome : 'unavailable'
    update(id, { generated: { status } })
  } catch {
    update(id, { generated: { status: 'unavailable' } })
  }
}

export const assistant = {
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  get: () => state,
  setOpen: (open: boolean) => set({ open }),
  /** Asks the server once whether free questions are open on this host; production answers no until decided. */
  async checkService() {
    if (state.service !== 'unknown') return
    set({ service: 'checking' })
    try {
      const response = await post('status', {})
      const body = await response.json().catch(() => ({})) as { available?: unknown }
      set({ service: response.ok && body.available === true ? 'live' : 'off' })
    } catch {
      set({ service: 'off' })
    }
  },
  ask(answer: PreparedAnswer, node: BrainNodeId) {
    // Under reduced motion the answer is shown at once (a run that is already over).
    const run = { startedAt: reducedMotion() ? -Infinity : performance.now(), chars: answer.answer.fr.length, lit: litNodes(answer.sources) }
    set({ open: true, exchanges: [...state.exchanges, { id: nextId++, question: answer.question.fr, answer, generated: null, node, run }] })
  },
  askFree(text: string) {
    const id = nextId++
    const live = state.service === 'live'
    set({ open: true, exchanges: [...state.exchanges, { id, question: text, answer: null, generated: live ? { status: 'pending' } : null, node: null, run: null }] })
    if (live) void send(id, text)
  },
}

export function useAssistant() {
  return useSyncExternalStore(assistant.subscribe, assistant.get, assistant.get)
}

/** The answer the network should play: the last one, while the chat is open. */
export function currentRun(s: State) {
  return s.open ? (s.exchanges.at(-1)?.run ?? null) : null
}
