import { createServerClient } from '@/lib/supabase/server'
import { Document } from '@/lib/types/database'

export async function listUserDocuments(userId: string): Promise<Document[]> {
  const supabase = createServerClient()
  const { data, error } = await supabase
    .from('documents')
    .select('*, templates(name, slug, category)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return (data as Document[]) || []
}
