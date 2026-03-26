'use client'

import { useUserDocuments } from '@/lib/hooks/use-user-documents'
import { RecentDocuments } from './recent-documents'

export function DashboardDocs() {
  const { documents } = useUserDocuments()

  return <RecentDocuments documents={documents} />
}
