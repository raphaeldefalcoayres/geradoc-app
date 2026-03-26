import { createServerClient } from '@/lib/supabase/server'

export async function uploadGeneratedFile({
  userId,
  documentId,
  buffer,
}: {
  userId: string
  documentId: string
  buffer: Buffer
}): Promise<string> {
  const supabase = createServerClient()
  const path = `${userId}/${documentId}.docx`

  const { error } = await supabase.storage
    .from('documents')
    .upload(path, buffer, {
      contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      upsert: true,
    })

  if (error) throw error

  const { data } = supabase.storage.from('documents').getPublicUrl(path)
  return data.publicUrl
}
