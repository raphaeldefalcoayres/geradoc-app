'use client'

import { useUserDocuments } from '@/lib/hooks/use-user-documents'
import { DocumentList } from '@/components/documents/document-list'
import { PageHeader } from '@/components/ui/page-header'

export default function DocumentsPage() {
  const { documents, loading } = useUserDocuments()

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        badge="Documentos"
        title="Meus Documentos"
        subtitle="Histórico de todos os documentos gerados."
      />

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin" />
        </div>
      ) : (
        <DocumentList documents={documents} />
      )}
    </div>
  )
}
