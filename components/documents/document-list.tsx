import { Document } from '@/lib/types/database'
import { DocumentCard } from './document-card'
import { History } from 'lucide-react'

interface DocumentListProps {
  documents: Document[]
}

export function DocumentList({ documents }: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
        <div className="w-14 h-14 rounded-card bg-surface-3 border border-border flex items-center justify-center">
          <History className="w-6 h-6 text-text-muted" strokeWidth={1.5} />
        </div>
        <div>
          <p className="font-body font-semibold text-text-primary">Nenhum documento ainda</p>
          <p className="font-body text-sm text-text-muted mt-1">Gere seu primeiro documento na biblioteca de templates.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {documents.map((doc) => (
        <DocumentCard key={doc.id} document={doc} />
      ))}
    </div>
  )
}
