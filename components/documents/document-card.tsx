import { Document } from '@/lib/types/database'
import { formatDate } from '@/lib/utils/format-date'
import { FileText, Download } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface DocumentCardProps {
  document: Document
}

export function DocumentCard({ document }: DocumentCardProps) {
  const template = (document as Document & { templates?: { name: string; slug: string; category: string } }).templates
  const pdfUrl = document.pdf_url

  return (
    <div className="bg-white border border-border rounded-card shadow-card p-6 flex items-center gap-4 transition-all duration-[220ms] ease-out hover:shadow-card-hover group">
      <div className="w-10 h-10 rounded-[10px] bg-surface-3 border border-border flex items-center justify-center shrink-0">
        <FileText className="w-5 h-5 text-text-muted" strokeWidth={1.5} />
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-body text-sm font-semibold text-text-primary truncate">
          {template?.name || 'Documento'}
        </p>
        <div className="flex items-center gap-2 mt-1">
          {template?.category && (
            <Badge variant="default" className="text-[10px] py-0.5">{template.category}</Badge>
          )}
          <span className="text-xs text-text-muted font-body">{formatDate(document.created_at)}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <a
          href={document.file_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sm font-medium text-accent hover:text-blue-700 font-body transition-colors duration-[150ms]"
          aria-label={pdfUrl ? 'Baixar Word' : 'Baixar documento'}
        >
          <Download className="w-4 h-4" strokeWidth={1.5} />
          <span className="hidden md:block">{pdfUrl ? 'Word' : 'Baixar'}</span>
        </a>
        {pdfUrl && (
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-medium text-red-600 hover:text-red-700 font-body transition-colors duration-[150ms]"
            aria-label="Baixar PDF"
          >
            <Download className="w-4 h-4" strokeWidth={1.5} />
            <span className="hidden md:block">PDF</span>
          </a>
        )}
      </div>
    </div>
  )
}
