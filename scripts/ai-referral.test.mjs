import assert from 'node:assert/strict'
import test from 'node:test'
import { aiReferral } from '../lib/ai-referral.js'

test('referrals use exact known hosts and return only fixed source and signal labels', () => {
  for (const [host, source] of [
    ['chatgpt.com', 'chatgpt'], ['chat.openai.com', 'chatgpt'],
    ['www.perplexity.ai', 'perplexity'], ['claude.ai', 'claude'],
    ['gemini.google.com', 'gemini'], ['copilot.microsoft.com', 'copilot'],
    ['grok.com', 'grok'], ['chat.mistral.ai', 'mistral'],
    ['chat.deepseek.com', 'deepseek'], ['www.meta.ai', 'meta_ai'], ['you.com', 'you_com'],
  ]) {
    assert.deepEqual(aiReferral('?unrelated=value', `https://${host}/private?prompt=private`),
      { ai_source: source, ai_signal: 'referrer' })
  }
})

test('a single recognized campaign source works when referrer is missing', () => {
  assert.deepEqual(aiReferral('?utm_source=ChatGPT.com&utm_content=discard', ''),
    { ai_source: 'chatgpt', ai_signal: 'utm' })
  assert.deepEqual(aiReferral('?utm_source=Claude', 'https://chatgpt.com/'),
    { ai_source: 'claude', ai_signal: 'utm' })
})

test('paid or ambiguous campaigns do not receive AI referral credit', () => {
  for (const query of ['?utm_source=email', '?utm_source=chatgpt&utm_source=claude',
    '?utm_source=chatgpt&utm_medium=CPC', '?utm_medium=paid_social',
    '?gclid=test', '?msclkid=test', '?wbraid=test', '?gbraid=test&utm_source=chatgpt']) {
    assert.equal(aiReferral(query, 'https://chatgpt.com/'), null)
  }
})

test('direct, ordinary search, malformed and misleading referrers stay unclassified', () => {
  for (const url of ['', 'not a URL', 'https://www.google.com/', 'https://www.bing.com/',
    'https://chatgpt.com.example.org/', 'https://chatgpt.com@example.org/', 'https://shop.example/?q=claude.ai',
    'https://mychatgpt.com/', 'https://www.rcompleteautocare.com/', 'http://chatgpt.com/']) {
    assert.equal(aiReferral('', url), null)
  }
  assert.equal(aiReferral('?utm_source=__proto__', ''), null)
  assert.equal(aiReferral('?utm_source=chatgpt.com.example.org', ''), null)
})
