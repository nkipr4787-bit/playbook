export const PAYMENTS_ENABLED = import.meta.env.PUBLIC_PAYMENTS_ENABLED === 'true'
export const API_BASE = (import.meta.env.PUBLIC_API_BASE || '').replace(/\/+$/, '')

export class ApiError extends Error {
  status: number
  constructor(status: number) {
    super('Request failed')
    this.status = status
  }
}

export async function api(path: string, body?: object) {
  const response = await fetch(API_BASE + '/api/' + path, {
    method: body ? 'POST' : 'GET',
    headers: body ? { 'Content-Type': 'application/json' } : {},
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
    credentials: 'omit',
    signal: AbortSignal.timeout(30000),
  })
  if (!response.ok) throw new ApiError(response.status)
  return response.json()
}

export function jobLink(page: 'status' | 'result', job: string, token?: string) {
  const params = new URLSearchParams({ job })
  if (token) params.set('token', token)
  return import.meta.env.BASE_URL.replace(/\/$/, '') + '/create/' + page + '/?' + params
}

export async function checkout(job: string, token: string) {
  const { url } = await api('checkout', { job_id: job, token })
  const destination = new URL(url)
  if (destination.origin !== 'https://checkout.stripe.com') throw Error('Invalid checkout URL')
  location.assign(destination)
}
