// Only these fixed labels can reach analytics. Google and Bing search traffic
// cannot be reliably attributed to their AI features from the hostname alone.
const domains = new Map([
  ["chatgpt.com", "chatgpt"],
  ["chat.openai.com", "chatgpt"],
  ["perplexity.ai", "perplexity"],
  ["claude.ai", "claude"],
  ["gemini.google.com", "gemini"],
  ["copilot.microsoft.com", "copilot"],
  ["grok.com", "grok"],
  ["chat.mistral.ai", "mistral"],
  ["chat.deepseek.com", "deepseek"],
  ["meta.ai", "meta_ai"],
  ["you.com", "you_com"],
])

const sources = new Map(domains)
for (const source of domains.values()) sources.set(source, source)

/**
 * Classify the initial navigation only. Never copy query values, a prompt,
 * the referrer URL or a visitor identifier into an event parameter.
 * @param {string} search
 * @param {string} referrer
 */
export function aiReferral(search, referrer) {
  const query = new URLSearchParams(search)
  if (['gclid', 'gbraid', 'wbraid', 'msclkid'].some(key => query.has(key))) return null

  const paid = /^(?:cpc|ppc|cpm|cpa|paid.*|display|sponsored|retargeting)$/i
  if (query.getAll('utm_medium').some(value => paid.test(value.trim()))) return null
  const tags = query.getAll('utm_source')
  if (tags.length) {
    if (tags.length !== 1) return null
    const source = sources.get(tags[0].trim().toLowerCase().replace(/^www\./, ''))
    return source ? { ai_source: source, ai_signal: 'utm' } : null
  }
  if (!referrer) return null
  try {
    const url = new URL(referrer)
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null
    const source = domains.get(url.hostname.replace(/^www\./, ''))
    return source ? { ai_source: source, ai_signal: 'referrer' } : null
  } catch {
    return null
  }
}
