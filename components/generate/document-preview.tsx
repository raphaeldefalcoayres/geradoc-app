'use client'

import { TemplateVariable } from '@/lib/types/database'
import { Badge } from '@/components/ui/badge'
import { FileText, CheckCircle } from 'lucide-react'

interface DocumentPreviewProps {
  templateName: string
  category: string
  variables: TemplateVariable[]
  values: Record<string, string>
  generated: boolean
}

export function DocumentPreview({
  templateName,
  category,
  variables,
  values,
  generated,
}: DocumentPreviewProps) {
  const filledCount = variables.filter((v) => values[v.name]?.trim()).length
  const totalRequired = variables.filter((v) => v.required).length
  const filledRequired = variables.filter((v) => v.required && values[v.name]?.trim()).length
  const progress = totalRequired > 0 ? Math.round((filledRequired / totalRequired) * 100) : 100
  const isComplete = filledRequired === totalRequired

  return (
    <div className="flex flex-col gap-4">
      {/* Progress indicator */}
      <div className="bg-white border border-border rounded-card shadow-card p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="font-body text-sm font-semibold text-text-primary">
            Campos preenchidos
          </span>
          <span className="font-body text-sm font-semibold text-accent">
            {filledCount}/{variables.length}
          </span>
        </div>
        <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden">
          <div
            className="h-full bg-accent rounded-full transition-all duration-[350ms] ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        {isComplete && (
          <div className="flex items-center gap-1.5 mt-3">
            <CheckCircle className="w-3.5 h-3.5 text-green-500" strokeWidth={2} />
            <span className="font-body text-xs text-green-600 font-medium">Pronto para gerar</span>
          </div>
        )}
      </div>

      {/* Document preview card */}
      <div
        className="bg-white border border-border rounded-card shadow-card overflow-hidden"
        aria-label="Preview do documento"
      >
        {/* Paper header */}
        <div className="bg-primary px-6 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
            <FileText className="w-4 h-4 text-white" strokeWidth={1.5} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-display text-sm font-bold text-white truncate">{templateName}</p>
            <p className="font-body text-xs text-white/60">{category}</p>
          </div>
          {generated && (
            <div className="w-6 h-6 rounded-full bg-green-400 flex items-center justify-center shrink-0">
              <CheckCircle className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
            </div>
          )}
        </div>

        {/* Paper body */}
        <div className="p-5 flex flex-col gap-4">
          {/* Decorative header lines */}
          <div className="flex flex-col gap-1.5 pb-4 border-b border-border">
            <div className="h-2 bg-surface-3 rounded-full w-3/4" />
            <div className="h-2 bg-surface-3 rounded-full w-1/2" />
          </div>

          {/* Variable fields preview */}
          <div className="flex flex-col gap-3">
            {variables.map((variable) => {
              const value = values[variable.name]?.trim()
              const isEmpty = !value

              return (
                <div key={variable.id} className="flex flex-col gap-1">
                  <span className="font-body text-[10px] font-semibold uppercase tracking-[0.06em] text-text-muted">
                    {variable.label}
                    {variable.required && <span className="text-red-400 ml-0.5">*</span>}
                  </span>
                  {isEmpty ? (
                    <div className="h-4 bg-surface-3 rounded w-full relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent animate-[shimmer_1.5s_infinite]" />
                    </div>
                  ) : (
                    <p
                      className="font-body text-xs text-text-primary leading-relaxed"
                      style={{
                        display: '-webkit-box',
                        WebkitLineClamp: variable.type === 'textarea' ? 3 : 1,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {value}
                    </p>
                  )}
                </div>
              )
            })}
          </div>

          {/* Decorative footer */}
          <div className="pt-4 border-t border-border flex flex-col gap-1.5">
            <div className="h-1.5 bg-surface-3 rounded-full w-1/3" />
            <div className="flex items-center gap-3 mt-2">
              <div className="flex-1 h-px bg-border" />
              <span className="font-body text-[9px] text-text-muted uppercase tracking-wider">Assinatura</span>
              <div className="flex-1 h-px bg-border" />
            </div>
          </div>
        </div>
      </div>

      <p className="font-body text-[11px] text-text-muted text-center leading-relaxed px-2">
        Preview ilustrativo. O documento final será gerado em DOCX.
      </p>
    </div>
  )
}
