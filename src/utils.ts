export function extractContentType(headers: HeadersInit = {}): string | undefined {
  for (const k in headers) {
    if (k.toLowerCase() === "content-type") return headers[k]
  }
}

export function normalizeHeaders(headers?: HeadersInit | null): Record<string, string> {
  if (!headers) return {}
  if (Array.isArray(headers) || "entries" in headers && typeof headers.entries === "function")
    return Object.fromEntries(new Headers(headers))
  return headers as Record<string, string>
}

export function isLikelyJsonMime(value: string): boolean {
  return /^application\/.*json/.test(value)
}

function isPlainObject(value: unknown): boolean {
  if (typeof value !== "object" || value === null) return false
  const proto = Object.getPrototypeOf(value)
  return proto === null || Object.getPrototypeOf(proto) === null
}

export const mix = (one: object, two: object, mergeArrays = false) => {
  const acc = { ...one }
  for (const key in two) {
    if (!Object.prototype.hasOwnProperty.call(two, key)) continue
    const value = one[key]
    const newValue = two[key]
    acc[key] = Array.isArray(value) && Array.isArray(newValue) ?
      mergeArrays ? [...value, ...newValue] : newValue :
      isPlainObject(value) && isPlainObject(newValue) ?
        mix(value, newValue, mergeArrays) :
        newValue
  }
  return acc
}
