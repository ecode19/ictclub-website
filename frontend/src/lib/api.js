// Small helper for calling the Laravel API.
// In development, Vite proxies /api to the backend (see vite.config.js).
export async function api(path, options = {}) {
  const response = await fetch(`/api${path}`, {
    headers: { Accept: 'application/json', ...options.headers },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`)
  }

  return response.json()
}
