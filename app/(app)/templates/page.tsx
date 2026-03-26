import { getTemplates } from '@/lib/services/templates/get-templates'
import { TemplateGrid } from '@/components/templates/template-grid'
import { PageHeader } from '@/components/ui/page-header'
import { Template } from '@/lib/types/database'

export const dynamic = 'force-dynamic'

export default async function TemplatesPage() {
  let templates: Template[] = []
  try {
    templates = await getTemplates()
  } catch {
    // Database not yet seeded or unavailable
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        badge="Templates"
        title="Biblioteca de Templates"
        subtitle="Escolha um modelo e preencha os dados para gerar seu documento."
      />
      <TemplateGrid templates={templates} />
    </div>
  )
}
