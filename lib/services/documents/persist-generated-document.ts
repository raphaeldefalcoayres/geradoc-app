import type { SupabaseClient } from '@supabase/supabase-js'

export type PersistDocumentRow = {
  id: string
  user_id: string
  template_id: string
  data: Record<string, string>
  file_url: string
  pdf_url: string | null
}

export async function persistGeneratedDocument(
  client: SupabaseClient,
  row: PersistDocumentRow,
  debug?: { accessClaims?: Record<string, unknown> | null }
) {
  if (row.pdf_url !== null) {
    const { error } = await client.from('documents').insert({
      id: row.id,
      user_id: row.user_id,
      template_id: row.template_id,
      data: row.data,
      file_url: row.file_url,
      pdf_url: row.pdf_url,
    })
    if (!error) return

    const accessRole = debug?.accessClaims?.['role']
    const accessSub = debug?.accessClaims?.['sub']
    if (error) {
      console.error('Document persist with pdf_url failed:', error.message, {
        user_id: row.user_id,
        accessRole,
        accessSub,
      })
    }
  }

  const { error: err2 } = await client.from('documents').insert({
    id: row.id,
    user_id: row.user_id,
    template_id: row.template_id,
    data: row.data,
    file_url: row.file_url,
  })
  if (err2) {
    const accessRole = debug?.accessClaims?.['role']
    const accessSub = debug?.accessClaims?.['sub']
    console.error('Document persist failed:', err2.message, {
      user_id: row.user_id,
      accessRole,
      accessSub,
    })
  }
}
