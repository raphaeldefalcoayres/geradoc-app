import { Template } from '@/lib/types/database'
import { TemplateCard } from './template-card'

interface TemplateGridProps {
  templates: Template[]
}

export function TemplateGrid({ templates }: TemplateGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {templates.map((template, i) => (
        <div
          key={template.id}
          className={`animate-fade-up delay-${Math.min(i + 1, 4) as 1 | 2 | 3 | 4}`}
          style={{ opacity: 0 }}
        >
          <TemplateCard template={template} />
        </div>
      ))}
    </div>
  )
}
