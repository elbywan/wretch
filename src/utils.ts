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

/** Checks if the value is an object that fetch is able to send without any conversion. */
export function isNativeBody(value: unknown): boolean {
  return globalThis.ArrayBuffer?.isView(value) ||
    // Some platforms do not implement all of these types
    ["FormData", "Blob", "URLSearchParams", "ArrayBuffer", "ReadableStream"]
      .some(type => globalThis[type] && value instanceof globalThis[type])
}

export function isLikelyJsonMime(value: string): boolean {
  return /^application\/.*json/.test(value)
}

export const mix = (one: object, two: object, mergeArrays = false) => {
  const acc = { ...one }
  for (const key in two) {
    if (!Object.prototype.hasOwnProperty.call(two, key)) continue
    const value = one[key]
    const newValue = two[key]
    acc[key] = Array.isArray(value) && Array.isArray(newValue) ?
      mergeArrays ? [...value, ...newValue] : newValue :
      typeof value === "object" && typeof newValue === "object" ?
        mix(value, newValue, mergeArrays) :
        newValue
  }
  return acc
}
