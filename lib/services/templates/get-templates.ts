import { createServerClient } from '@/lib/supabase/server'
import { Template } from '@/lib/types/database'

export async function getTemplates(): Promise<Template[]> {
  const supabase = createServerClient()
  const { data, error } = await supabase
    .from('templates')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) throw error
  return data || []
}
