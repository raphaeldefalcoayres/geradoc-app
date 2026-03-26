'use client'

import { useForm } from 'react-hook-form'
import { TemplateVariable } from '@/lib/types/database'
import { VariableField } from './variable-field'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { CheckCircle, AlertCircle, Download } from 'lucide-react'
import { downloadFromUrl } from '@/lib/utils/download'
import { supabase } from '@/lib/supabase/client'

interface DynamicTemplateFormProps {
  templateSlug: string
  variables: TemplateVariable[]
}

export function DynamicTemplateForm({ templateSlug, variables }: DynamicTemplateFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [fileUrl, setFileUrl] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const { register, handleSubmit, formState: { errors } } = useForm<Record<string, string>>()

  async function onSubmit(data: Record<string, string>) {
    setStatus('loading')
    setErrorMsg(null)

    try {
      const { data: { session } } = await supabase.auth.getSession()

      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(session?.access_token && { 'Authorization': `Bearer ${session.access_token}` }),
        },
        body: JSON.stringify({
          templateSlug,
          data,
          userId: session?.user?.id,
        }),
      })

      const contentType = res.headers.get('content-type')

      // If it's a DOCX binary response (storage failed fallback)
      if (contentType?.includes('application/vnd')) {
        const blob = await res.blob()
        const url = URL.createObjectURL(blob)
        setFileUrl(url)
        setStatus('success')
        return
      }

      const result = await res.json()

      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Erro ao gerar documento.')
      }

      setFileUrl(result.fileUrl)
      setStatus('success')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Não foi possível gerar o documento. Tente novamente.')
      setStatus('error')
    }
  }

  if (status === 'success' && fileUrl) {
    return (
      <div className="flex flex-col items-center gap-6 py-8 animate-fade-up" style={{ opacity: 0 }}>
        <div className="w-16 h-16 rounded-full bg-green-100 border border-green-200 flex items-center justify-center">
          <CheckCircle className="w-8 h-8 text-green-500" strokeWidth={1.5} />
        </div>
        <div className="text-center">
          <h3 className="font-display text-xl font-bold text-text-primary tracking-tight">Documento gerado!</h3>
          <p className="text-text-muted font-body text-sm mt-1">Seu documento está pronto para download.</p>
        </div>
        <div className="flex gap-3 flex-wrap justify-center">
          <Button onClick={() => downloadFromUrl(fileUrl, `${templateSlug}.docx`)} size="lg">
            <Download className="w-4 h-4" strokeWidth={1.5} />
            Baixar documento
          </Button>
          <Button variant="secondary" onClick={() => setStatus('idle')}>
            Gerar outro
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {variables.map((variable) => (
          <div key={variable.id} className={variable.type === 'textarea' ? 'md:col-span-2' : ''}>
            <VariableField variable={variable} register={register} errors={errors} />
          </div>
        ))}
      </div>

      {status === 'error' && errorMsg && (
        <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-card-sm px-4 py-3">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0" strokeWidth={1.5} />
          <p className="text-sm text-red-600 font-body">{errorMsg}</p>
        </div>
      )}

      <div className="pt-2">
        <Button
          type="submit"
          size="lg"
          loading={status === 'loading'}
          className="w-full md:w-auto min-w-[200px]"
        >
          {status === 'loading' ? 'Gerando documento...' : 'Gerar documento'}
        </Button>
      </div>
    </form>
  )
}
