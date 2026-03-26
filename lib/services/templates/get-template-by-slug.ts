import { createServerClient } from '@/lib/supabase/server'
import { Template, TemplateVariable } from '@/lib/types/database'

export async function getTemplateBySlug(slug: string): Promise<{
  template: Template
  variables: TemplateVariable[]
} | null> {
  const supabase = createServerClient()

  const { data: template, error: templateError } = await supabase
    .from('templates')
    .select('*')
    .eq('slug', slug)
    .single()

  if (templateError || !template) return null

  const { data: variables, error: varError } = await supabase
    .from('template_variables')
    .select('*')
    .eq('template_id', template.id)
    .order('id', { ascending: true })

  if (varError) throw varError

  return { template, variables: variables || [] }
}
