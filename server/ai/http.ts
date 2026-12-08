// Request checks shared by the AI Lab and Sentry's free questions: JSON replies that are never cached,
// bounded bodies, same-site POST only, and IP hashes that never store a clear IP.

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1'])
const DAY_MS = 24 * 60 * 60 * 1000

export const reply = (status: number, body: object, headers: HeadersInit = {}) => Response.json(body, {
  status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers },
})

export const hex = (bytes: ArrayBuffer | Uint8Array) => Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('')
const encoder = new TextEncoder()
export const sha256 = async (value: string) => hex(await crypto.subtle.digest('SHA-256', encoder.encode(value)))
export const hmac = async (secret: string, value: string) => {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(value)))
}
const utcDay = (now: number) => new Date(now).toISOString().slice(0, 10)

/** The key changes every day, so yesterday's rows are found with yesterday's key and no clear IP is ever needed. */
export const ipHashes = async (request: Request, secret: string, now: number) => {
  const ip = request.headers.get('CF-Connecting-IP') || 'local'
  const [today, yesterday] = await Promise.all([utcDay(now), utcDay(now - DAY_MS)].map(async day => hex(await hmac(`${secret}:${day}`, ip))))
  return { today: today!, yesterday: yesterday! }
}

export async function readJson(request: Request, maxBytes: number): Promise<Record<string, unknown> | null> {
  const reader = request.body?.getReader()
  if (!reader) return null
  const chunks: Uint8Array[] = []
  let size = 0
  for (;;) {
    const { value, done } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > maxBytes) { await reader.cancel(); return null }
    chunks.push(value)
  }
  try {
    const parsed: unknown = JSON.parse(await new Blob(chunks as BlobPart[]).text())
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as Record<string, unknown> : null
  } catch { return null }
}

/** Unknown host, wrong method, cross-site origin or a body that is not JSON: refused before any work. */
export function refuseRequest(request: Request, url: URL, openHosts: ReadonlySet<string>): Response | null {
  if (!openHosts.has(url.hostname)) return reply(404, {})
  if (request.method !== 'POST') return reply(405, {}, { Allow: 'POST' })
  const origin = request.headers.get('Origin')
  let originHost = ''
  try { originHost = origin ? new URL(origin).hostname : '' } catch { /* An invalid Origin is refused below. */ }
  const sameSite = originHost === url.hostname || (LOCAL_HOSTS.has(originHost) && LOCAL_HOSTS.has(url.hostname))
  if (!sameSite || request.headers.get('Sec-Fetch-Site') === 'cross-site') return reply(403, {})
  if (request.headers.get('Content-Type')?.split(';')[0]?.trim() !== 'application/json') return reply(415, {})
  return null
}
