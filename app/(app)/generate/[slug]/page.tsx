import { getTemplateBySlug } from '@/lib/services/templates/get-template-by-slug'
import { GeneratePageClient } from '@/components/generate/generate-page-client'
import { PageHeader } from '@/components/ui/page-header'
import { Badge } from '@/components/ui/badge'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

interface GeneratePageProps {
  params: Promise<{ slug: string }>
}

export default async function GeneratePage({ params }: GeneratePageProps) {
  const { slug } = await params
  const result = await getTemplateBySlug(slug)

  if (!result) notFound()

  const { template, variables } = result

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={template.name}
        subtitle={template.description || 'Preencha os campos abaixo para gerar seu documento.'}
        actions={<Badge variant="accent">{template.category}</Badge>}
      />

      <GeneratePageClient template={template} variables={variables} />
    </div>
  )
}
