import { Document } from '@/lib/types/database'
import { DocumentCard } from '@/components/documents/document-card'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface RecentDocumentsProps {
  documents: Document[]
}

export function RecentDocuments({ documents }: RecentDocumentsProps) {
  return (
    <div className="bg-white border border-border rounded-card shadow-card p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-lg font-bold text-text-primary tracking-tight">
          Documentos recentes
        </h2>
        <Link href="/documents" className="flex items-center gap-1 text-sm text-accent font-semibold font-body hover:gap-2 transition-all duration-[150ms]">
          Ver todos <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
        </Link>
      </div>
      {documents.length === 0 ? (
        <p className="text-sm text-text-muted font-body text-center py-8">Nenhum documento ainda.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {documents.slice(0, 5).map((doc) => (
            <DocumentCard key={doc.id} document={doc} />
          ))}
        </div>
      )}
    </div>
  )
}
