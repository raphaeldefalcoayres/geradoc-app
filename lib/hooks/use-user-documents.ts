'use client'

import { useCallback, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { Document } from '@/lib/types/database'

export function useUserDocuments(options: { limit?: number } = {}) {
  const { limit } = options
  const [documents, setDocuments] = useState<Document[]>([])
  const [loading, setLoading] = useState(true)

  const loadDocuments = useCallback(async () => {
    setLoading(true)
    const maxAttempts = 3
    let lastError: string | null = null

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        lastError = 'No session'
        await new Promise((r) => setTimeout(r, 250 * (attempt + 1)))
        continue
      }

      let res = await supabase
        .from('documents')
        .select('*, templates(name, slug, category)')
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false })
        .limit(limit ?? 500)

      if (res.error) {
        res = await supabase
          .from('documents')
          .select('*')
          .eq('user_id', session.user.id)
          .order('created_at', { ascending: false })
          .limit(limit ?? 500)
      }

      if (res.error) {
        console.error('documents query failed', res.error.message)
        lastError = res.error.message
        setDocuments([])
      } else {
        setDocuments((res.data as Document[]) || [])
      }

      setLoading(false)
      return
    }

    console.error('documents load failed', lastError)
    setDocuments([])
    setLoading(false)
  }, [limit])

  useEffect(() => {
    loadDocuments()
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      loadDocuments()
    })
    const onCustom = () => {
      loadDocuments()
    }
    globalThis.addEventListener('geradoc-documents-changed', onCustom)
    return () => {
      subscription.unsubscribe()
      globalThis.removeEventListener('geradoc-documents-changed', onCustom)
    }
  }, [loadDocuments])

  return { documents, loading, reload: loadDocuments }
}
