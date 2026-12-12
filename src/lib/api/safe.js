// Give up after a few seconds so an unreachable backend falls back to demo content quickly.
const TIMEOUT_MS = 4000

export const safe = async (fn) => {
  let timer
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve({ data: null, error: { message: 'The server took too long to respond.' } }), TIMEOUT_MS)
  })
  try {
    const result = await Promise.race([Promise.resolve(fn()), timeout])
    return { data: result.data ?? null, error: result.error ?? null }
  } catch (error) {
    return { data: null, error }
  } finally {
    clearTimeout(timer)
  }
}

