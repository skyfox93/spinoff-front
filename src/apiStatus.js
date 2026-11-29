// Tracks whether the API is slow to answer. The backend runs on a Heroku Eco
// dyno, which sleeps after 30 idle minutes; the first request after that waits
// while it boots (often 10-30 seconds). Any request still pending after
// SLOW_AFTER_MS counts as "reconnecting", and the UI shows a notice until it settles.

const SLOW_AFTER_MS = 2500
const RETRY_DELAY_MS = 3000
const MAX_RETRIES = 4

let slowCount = 0
const listeners = new Set()

const notify = () => listeners.forEach((fn) => fn(slowCount > 0))

export const subscribe = (fn) => {
  listeners.add(fn)
  fn(slowCount > 0)
  return () => listeners.delete(fn)
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Heroku answers 503 (H10/H20) when the dyno fails to boot in time; nothing
// reached the app, so trying again is safe for any method.
const isBootFailure = (resp) => resp.status === 503

// fetch() with two additions: it flags itself as slow after SLOW_AFTER_MS, and
// it retries while the backend is waking up. Network errors are retried only for
// GET (or when retryNetworkErrors is set), since a POST that failed mid-flight
// may already have been saved.
export function apiFetch(url, options = {}) {
  const { retryNetworkErrors, ...fetchOptions } = options
  const method = (fetchOptions.method || 'GET').toUpperCase()
  const retryOnNetworkError = method === 'GET' || retryNetworkErrors

  let slow = false
  const timer = setTimeout(() => {
    slow = true
    slowCount += 1
    notify()
  }, SLOW_AFTER_MS)
  const done = () => {
    clearTimeout(timer)
    if (slow) {
      slowCount -= 1
      notify()
    }
  }

  const retry = (n) => wait(RETRY_DELAY_MS).then(() => attempt(n + 1))
  const attempt = (n) =>
    fetch(url, fetchOptions).then(
      (resp) => (isBootFailure(resp) && n < MAX_RETRIES ? retry(n) : resp),
      (err) => (retryOnNetworkError && n < MAX_RETRIES ? retry(n) : Promise.reject(err))
    )

  const result = attempt(0)
  result.then(done, done)
  return result
}

// Fire-and-forget request so the dyno starts booting as soon as the page loads,
// before the visitor signs in. Without a token this is answered by the auth
// check with a quick 401, so the response itself doesn't matter.
export function wakeBackend(baseUrl) {
  apiFetch(`${baseUrl}/search`).catch(() => {})
}
