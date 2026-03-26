import { createClient } from '@supabase/supabase-js'

export function createServerClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  return createClient(supabaseUrl, supabaseKey)
}

export function createServiceRoleClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
}

function isValidServiceRoleKey() {
  const token = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (typeof token !== 'string' || token.trim().length === 0) return false
  const parts = token.split('.')
  if (parts.length < 2) return false

  try {
    const payload = parts[1]
    const json = Buffer.from(payload, 'base64url').toString('utf8')
    const parsed = JSON.parse(json) as { role?: string }
    return parsed.role === 'service_role'
  } catch {
    return false
  }
}

export function hasValidServiceRoleKey() {
  return isValidServiceRoleKey()
}

export function createAuthenticatedClient(accessToken: string) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  return createClient(supabaseUrl, supabaseKey, {
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
    auth: { autoRefreshToken: false, persistSession: false },
  })
}

export function getStorageClientForUploads(accessToken?: string) {
  if (typeof accessToken === 'string' && accessToken.length > 0) {
    if (isValidServiceRoleKey()) {
      return createServiceRoleClient()
    }
    return createAuthenticatedClient(accessToken)
  }

  if (isValidServiceRoleKey()) return createServiceRoleClient()
  return createServerClient()
}
