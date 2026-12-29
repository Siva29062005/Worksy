// Only allow same-site paths as post-login redirects (prevents open redirects).
export function safeNext(value: string | null | undefined, fallback = '/projects') {
  return value && value.startsWith('/') && !value.startsWith('//') && !value.includes('\\') ? value : fallback
}
export const withNext = (path: string, next: string) => `${path}?next=${encodeURIComponent(next)}`
