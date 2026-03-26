import { Template } from '@/lib/types/database'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { FileText, ArrowRight } from 'lucide-react'

interface TemplateCardProps {
  template: Template
}

const categoryColors: Record<string, 'default' | 'accent'> = {
  Freelancer: 'accent',
  Serviços: 'default',
  Imobiliário: 'default',
  Empresas: 'default',
  Tecnologia: 'accent',
}

export function TemplateCard({ template }: TemplateCardProps) {
  return (
    <div className="bg-white border border-border rounded-card shadow-card p-8 flex flex-col gap-4 transition-all duration-[220ms] ease-out hover:-translate-y-1 hover:shadow-card-hover group">
      <div className="flex items-start justify-between gap-3">
        <div className="w-11 h-11 rounded-[12px] bg-surface-3 border border-border flex items-center justify-center group-hover:bg-accent/5 transition-colors duration-[220ms]">
          <FileText className="w-5 h-5 text-text-muted group-hover:text-accent transition-colors duration-[220ms]" strokeWidth={1.5} />
        </div>
        <Badge variant={categoryColors[template.category] || 'default'}>
          {template.category}
        </Badge>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-display text-lg font-bold text-text-primary tracking-[-0.02em] leading-snug">
          {template.name}
        </h3>
        {template.description && (
          <p className="font-body text-sm text-text-secondary leading-[1.65]">
            {template.description}
          </p>
        )}
      </div>

      <div className="mt-auto pt-2">
        <Link href={`/generate/${template.slug}`} className="block">
          <Button variant="primary" size="sm" className="w-full gap-2 group/btn">
            Gerar documento
            <ArrowRight className="w-4 h-4 transition-transform duration-[150ms] group-hover/btn:translate-x-0.5" strokeWidth={1.5} />
          </Button>
        </Link>
      </div>
    </div>
  )
}
