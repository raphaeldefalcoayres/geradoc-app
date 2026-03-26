import { Template } from '@/lib/types/database'
import Link from 'next/link'
import { FileText, ArrowRight } from 'lucide-react'

interface TemplateShortcutsProps {
  templates: Template[]
}

export function TemplateShortcuts({ templates }: TemplateShortcutsProps) {
  return (
    <div className="bg-white border border-border rounded-card shadow-card p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-lg font-bold text-text-primary tracking-tight">
          Templates disponíveis
        </h2>
        <Link href="/templates" className="flex items-center gap-1 text-sm text-accent font-semibold font-body hover:gap-2 transition-all duration-[150ms]">
          Ver todos <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
        </Link>
      </div>
      <div className="flex flex-col gap-2">
        {templates.slice(0, 5).map((template) => (
          <Link
            key={template.id}
            href={`/generate/${template.slug}`}
            className="flex items-center gap-3 p-3 rounded-card-sm hover:bg-surface-3 transition-colors duration-[150ms] group"
          >
            <div className="w-8 h-8 rounded-lg bg-surface-3 group-hover:bg-white border border-border flex items-center justify-center transition-colors duration-[150ms]">
              <FileText className="w-4 h-4 text-text-muted" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary font-body truncate">{template.name}</p>
              <p className="text-xs text-text-muted font-body">{template.category}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity duration-[150ms]" strokeWidth={1.5} />
          </Link>
        ))}
      </div>
    </div>
  )
}
