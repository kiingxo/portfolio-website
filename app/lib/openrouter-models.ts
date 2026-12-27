/** Overridable so the route can be exercised against a local stand-in. */
export const OPENROUTER_BASE_URL = (
  process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1'
).replace(/\/+$/, '')

/**
 * Tried first, in this order: free models that answer directly instead of
 * reasoning first, which is what makes a reply start quickly. OpenRouter retires
 * free models without notice, so the list is checked against the models that
 * exist right now and topped up from them.
 */
export const PREFERRED_MODELS = [
  'google/gemma-4-31b-it:free',
  'google/gemma-4-26b-a4b-it:free',
  'nvidia/nemotron-3.5-lightning:free',
]

/** Routes to whichever free model is available. Slow at times, so it goes last. */
const ROUTER_MODEL = 'openrouter/free'

export const MAX_ATTEMPTS = 4

const LIST_TTL_MS = 60 * 60 * 1000
const LIST_TIMEOUT_MS = 5000

export type Candidate = {
  id: string
  /** Sent as the request's `reasoning` field. Left out for models that answer directly. */
  reasoning?: { effort: 'none' | 'minimal' | 'low' }
}

type ListedModel = {
  id?: unknown
  architecture?: { output_modalities?: unknown }
  reasoning?: {
    mandatory?: boolean | null
    default_enabled?: boolean | null
    supported_efforts?: string[] | null
  } | null
}

/** 0: answers directly. 1: reasoning can be switched off. 2: always reasons first. */
type Ranked = Candidate & { tier: 0 | 1 | 2 }

let cache: { at: number; models: Ranked[] } | null = null

function isFreeTextModel(model: ListedModel): model is ListedModel & { id: string } {
  if (typeof model.id !== 'string') return false
  // Ids that start with "~" are moving aliases; the models they point to are listed as well.
  if (model.id.startsWith('~')) return false
  if (!model.id.endsWith(':free')) return false
  const outputs = model.architecture?.output_modalities
  return !Array.isArray(outputs) || (outputs.length === 1 && outputs[0] === 'text')
}

/** Works out how to get the quickest start from a model, from what its listing says. */
function rank(model: ListedModel & { id: string }): Ranked {
  const reasoning = model.reasoning
  if (!reasoning || reasoning.default_enabled === false) return { id: model.id, tier: 0 }

  const efforts = Array.isArray(reasoning.supported_efforts) ? reasoning.supported_efforts : null
  // A missing list means every effort level is accepted.
  const accepts = (effort: string) => efforts === null || efforts.indexOf(effort) !== -1

  // Models with mandatory reasoning reject "none".
  if (!reasoning.mandatory && accepts('none')) {
    return { id: model.id, tier: 1, reasoning: { effort: 'none' } }
  }
  if (accepts('minimal')) return { id: model.id, tier: 2, reasoning: { effort: 'minimal' } }
  if (accepts('low')) return { id: model.id, tier: 2, reasoning: { effort: 'low' } }
  return { id: model.id, tier: 2 }
}

async function fetchFreeModels(url: string, apiKey?: string): Promise<Ranked[]> {
  try {
    const res = await fetch(url, {
      headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : undefined,
      signal: AbortSignal.timeout(LIST_TIMEOUT_MS),
      cache: 'no-store',
    })
    if (!res.ok) return []
    const json = (await res.json()) as { data?: ListedModel[] }
    return Array.isArray(json.data) ? json.data.filter(isFreeTextModel).map(rank) : []
  } catch {
    return []
  }
}

/**
 * Preferred models that still exist come first, then the rest with the quickest
 * starters ahead, and the free router as the last resort.
 */
export function orderCandidates(live: Ranked[]): Candidate[] {
  const router: Candidate = { id: ROUTER_MODEL }
  if (live.length === 0) {
    const fallback: Candidate[] = PREFERRED_MODELS.map((id) => ({ id }))
    return [...fallback.slice(0, MAX_ATTEMPTS - 1), router]
  }

  const place = (model: Ranked) => {
    const preferred = PREFERRED_MODELS.indexOf(model.id)
    return preferred === -1 ? PREFERRED_MODELS.length + model.tier : preferred
  }
  // Array.prototype.sort is stable, so models that tie keep OpenRouter's own order.
  const sorted = [...live].sort((a, b) => place(a) - place(b))
  const picked: Candidate[] = sorted
    .slice(0, MAX_ATTEMPTS - 1)
    .map(({ id, reasoning }) => (reasoning ? { id, reasoning } : { id }))
  return [...picked, router]
}

/**
 * The free models to try for a chat, best first. The live list is cached for an
 * hour; if it can't be read, the preferred list is used as it stands.
 */
export async function candidateModels(apiKey: string): Promise<Candidate[]> {
  const now = Date.now()
  if (!cache || now - cache.at > LIST_TTL_MS) {
    // The account's own list respects its privacy settings; the public list is the fallback.
    let models = await fetchFreeModels(`${OPENROUTER_BASE_URL}/models/user`, apiKey)
    if (models.length === 0) models = await fetchFreeModels(`${OPENROUTER_BASE_URL}/models`)
    if (models.length > 0) cache = { at: now, models }
  }
  return orderCandidates(cache?.models ?? [])
}
