import { createServerClient } from '@/lib/supabase/server'

export async function createDocument({
  userId,
  templateId,
  data,
  fileUrl,
}: {
  userId: string
  templateId: string
  data: Record<string, string>
  fileUrl: string
}) {
  const supabase = createServerClient()
  const { data: doc, error } = await supabase
    .from('documents')
    .insert({ user_id: userId, template_id: templateId, data, file_url: fileUrl })
    .select()
    .single()

  if (error) throw error
  return doc
}
