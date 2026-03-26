export function getEmailInitials(email?: string | null) {
  if (!email) return '?'
  const local = email.split('@')[0] ?? ''
  const cleaned = local.replaceAll(/[^a-zA-Z0-9]/g, '')
  if (!cleaned) return '?'
  const first = cleaned[0] ?? '?'
  const last = cleaned.length > 1 ? (cleaned.at(-1) ?? first) : first
  return (first + last).toUpperCase()
}

export function getNameInitials(fullName?: string | null) {
  const name = (fullName ?? '').trim()
  if (!name) return null
  const parts = name.split(/\s+/).filter(Boolean)
  const first = parts[0]?.[0]
  const last = parts.length > 1 ? parts.at(-1)?.[0] : first
  if (!first || !last) return null
  return (first + last).toUpperCase()
}

export function getUserLabel(params: { email?: string | null; fullName?: string | null }) {
  const fullName = (params.fullName ?? '').trim()
  if (fullName) {
    return {
      avatarText: getNameInitials(fullName) ?? getEmailInitials(params.email),
      displayName: fullName,
    }
  }

  return {
    avatarText: getEmailInitials(params.email),
    displayName: params.email ?? '',
  }
}

export function normalizeWhatsapp(value: string) {
  return value.replaceAll(/\D/g, '')
}
