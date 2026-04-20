const CHARS = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
const PUBLIC_ID_RE = /^[0-9a-zA-Z]{8}$/

export function generatePublicId(): string {
  let id = ''
  for (let i = 0; i < 8; i++) {
    id += CHARS[Math.floor(Math.random() * 62)]
  }
  return id
}

// Extracts the 8-char public ID from a slug-id token like 'waste-warriors-a3f9k2q8'
export function parsePublicId(token: string): string | null {
  const last = token.split('-').pop() ?? ''
  return PUBLIC_ID_RE.test(last) ? last : null
}
