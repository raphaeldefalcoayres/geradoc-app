'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase/client'
import { StatsCards } from './stats-cards'

export function DashboardStats({ totalTemplates }: { totalTemplates: number }) {
  const [totalDocuments, setTotalDocuments] = useState(0)

  useEffect(() => {
    const refresh = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        setTotalDocuments(0)
        return
      }
      const { count } = await supabase
        .from('documents')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', session.user.id)
      setTotalDocuments(count || 0)
    }
    refresh()
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      refresh()
    })
    const onCustom = () => {
      refresh()
    }
    globalThis.addEventListener('geradoc-documents-changed', onCustom)
    return () => {
      subscription.unsubscribe()
      globalThis.removeEventListener('geradoc-documents-changed', onCustom)
    }
  }, [])

  return <StatsCards totalDocuments={totalDocuments} totalTemplates={totalTemplates} />
}
