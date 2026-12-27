const MODELS_URL = 'https://openrouter.ai/api/v1/models'

/**
 * Tried first, in this order. OpenRouter retires free models without notice,
 * so this list is checked against the models that exist right now and topped
 * up from them. `openrouter/free` routes to whichever free model is available.
 */
export const PREFERRED_MODELS = [
  'openrouter/free',
  'google/gemma-4-31b-it:free',
  'nvidia/nemotron-3-ultra-550b-a55b:free',
  'z-ai/glm-5.3:free',
]

export const MAX_ATTEMPTS = 5

const LIST_TTL_MS = 60 * 60 * 1000
const LIST_TIMEOUT_MS = 6000

type ListedModel = {
  id?: unknown
  architecture?: { output_modalities?: unknown }
}

let cache: { at: number; ids: string[] } | null = null

function isFreeTextModel(model: ListedModel): model is ListedModel & { id: string } {
  if (typeof model.id !== 'string') return false
  // Ids that start with "~" are moving aliases; the models they point to are listed as well.
  if (model.id.startsWith('~')) return false
  if (model.id !== 'openrouter/free' && !model.id.endsWith(':free')) return false
  const outputs = model.architecture?.output_modalities
  return !Array.isArray(outputs) || (outputs.length === 1 && outputs[0] === 'text')
}

async function fetchFreeModelIds(url: string, apiKey?: string): Promise<string[]> {
  try {
    const res = await fetch(url, {
      headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : undefined,
      signal: AbortSignal.timeout(LIST_TIMEOUT_MS),
      cache: 'no-store',
    })
    if (!res.ok) return []
    const json = (await res.json()) as { data?: ListedModel[] }
    return Array.isArray(json.data) ? json.data.filter(isFreeTextModel).map((model) => model.id) : []
  } catch {
    return []
  }
}

/** Preferred models that still exist come first, then any other free model on offer. */
export function orderCandidates(live: string[]): string[] {
  if (live.length === 0) return PREFERRED_MODELS.slice(0, MAX_ATTEMPTS)
  const listed = new Set(live)
  const preferred = PREFERRED_MODELS.filter((id) => id === 'openrouter/free' || listed.has(id))
  const rest = live.filter((id) => !preferred.includes(id))
  return [...preferred, ...rest].slice(0, MAX_ATTEMPTS)
}

/**
 * The free models to try for a chat, best first. The live list is cached for an
 * hour; if it can't be read, the preferred list is used as it stands.
 */
export async function candidateModels(apiKey: string): Promise<string[]> {
  const now = Date.now()
  if (!cache || now - cache.at > LIST_TTL_MS) {
    // The account's own list respects its privacy settings; the public list is the fallback.
    let ids = await fetchFreeModelIds(`${MODELS_URL}/user`, apiKey)
    if (ids.length === 0) ids = await fetchFreeModelIds(MODELS_URL)
    if (ids.length > 0) cache = { at: now, ids }
  }
  return orderCandidates(cache?.ids ?? [])
}
