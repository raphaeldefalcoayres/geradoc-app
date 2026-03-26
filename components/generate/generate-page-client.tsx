'use client'

import { useForm } from 'react-hook-form'
import { Template, TemplateVariable } from '@/lib/types/database'
import { VariableField } from './variable-field'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useState } from 'react'
import {
  CheckCircle,
  AlertCircle,
  FileText,
  FileDown,
  RefreshCw,
  Loader2,
} from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { DocumentPreview } from './document-preview'

interface GeneratePageClientProps {
  template: Template
  variables: TemplateVariable[]
}

type GenerateResult = {
  docxUrl: string | null
  pdfUrl: string | null
}

async function callGenerate(
  templateSlug: string,
  data: Record<string, string>,
  accessToken: string | undefined,
  formats: ('docx' | 'pdf')[]
): Promise<GenerateResult> {
  const res = await fetch('/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: JSON.stringify({ templateSlug, data, formats }),
  })

  const contentType = res.headers.get('content-type') || ''

  if (contentType.includes('application/json')) {
    const result = await res.json()
    if (!res.ok || !result.success) throw new Error(result.error || 'Erro ao gerar.')
    return {
      docxUrl: result.docxUrl ?? result.fileUrl ?? null,
      pdfUrl: result.pdfUrl ?? null,
    }
  }

  if (!res.ok) {
    throw new Error('Erro ao gerar o arquivo.')
  }

  const blob = await res.blob()
  const url = URL.createObjectURL(blob)
  if (formats.length === 1) {
    const fmt = formats[0]
    return {
      docxUrl: fmt === 'docx' ? url : null,
      pdfUrl: fmt === 'pdf' ? url : null,
    }
  }

  return { docxUrl: url, pdfUrl: null }
}

export function GeneratePageClient({ template, variables }: GeneratePageClientProps) {
  const [status, setStatus] = useState<'idle' | 'generating' | 'success' | 'error'>('idle')
  const [result, setResult] = useState<GenerateResult>({ docxUrl: null, pdfUrl: null })
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const { register, handleSubmit, watch, formState: { errors } } = useForm<Record<string, string>>()
  const watchedValues = watch()

  const isLoading = status === 'generating'

  async function onSubmit(data: Record<string, string>) {
    setStatus('generating')
    setErrorMsg(null)

    try {
      const { data: { session } } = await supabase.auth.getSession()
      const accessToken = session?.access_token

      if (session) {
        const out = await callGenerate(template.slug, data, accessToken, ['docx', 'pdf'])
        setResult(out)
      } else {
        const [docxRes, pdfRes] = await Promise.all([
          callGenerate(template.slug, data, undefined, ['docx']),
          callGenerate(template.slug, data, undefined, ['pdf']),
        ])
        setResult({ docxUrl: docxRes.docxUrl, pdfUrl: pdfRes.pdfUrl })
      }

      setStatus('success')
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('geradoc-documents-changed'))
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Não foi possível gerar o documento. Tente novamente.')
      setStatus('error')
    }
  }

  async function handleDownload(url: string, ext: string) {
    const filename = `${template.slug}.${ext}`
    if (url.startsWith('blob:')) {
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      a.rel = 'noopener'
      a.click()
      return
    }
    try {
      const res = await fetch(url, { mode: 'cors' })
      if (!res.ok) throw new Error('fetch failed')
      const blob = await res.blob()
      const blobUrl = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = blobUrl
      a.download = filename
      a.rel = 'noopener'
      a.click()
      URL.revokeObjectURL(blobUrl)
    } catch {
      globalThis.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6 items-start">
      <Card padding="lg">
        <h2 className="font-display text-base font-bold text-text-primary tracking-tight mb-6">
          Dados do documento
        </h2>

        {status === 'success' ? (
          <div className="flex flex-col items-center gap-6 py-6 animate-fade-up" style={{ opacity: 0 }}>
            <div className="w-16 h-16 rounded-full bg-green-100 border border-green-200 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-500" strokeWidth={1.5} />
            </div>
            <div className="text-center">
              <h3 className="font-display text-xl font-bold text-text-primary tracking-tight">
                Documento gerado!
              </h3>
              <p className="text-text-muted font-body text-sm mt-1">
                Escolha o formato para download.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md">
              {result.docxUrl && (
                <button
                  onClick={() => handleDownload(result.docxUrl!, 'docx')}
                  className="flex items-center gap-3 p-4 rounded-card-sm border-2 border-border bg-white hover:border-primary hover:shadow-card transition-all duration-[220ms] group text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                    <FileText className="w-5 h-5 text-blue-600" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-body text-sm font-bold text-text-primary">Word</p>
                    <p className="font-body text-xs text-text-muted">.docx editável</p>
                  </div>
                </button>
              )}

              {result.pdfUrl && (
                <button
                  onClick={() => handleDownload(result.pdfUrl!, 'pdf')}
                  className="flex items-center gap-3 p-4 rounded-card-sm border-2 border-border bg-white hover:border-red-400 hover:shadow-card transition-all duration-[220ms] group text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center shrink-0 group-hover:bg-red-100 transition-colors">
                    <FileDown className="w-5 h-5 text-red-500" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-body text-sm font-bold text-text-primary">PDF</p>
                    <p className="font-body text-xs text-text-muted">.pdf para envio</p>
                  </div>
                </button>
              )}
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => { setStatus('idle'); setResult({ docxUrl: null, pdfUrl: null }) }}
            >
              <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.5} />
              Gerar outro
            </Button>
          </div>
        ) : (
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
                disabled={isLoading}
                className="w-full md:w-auto min-w-[220px]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                    Gerando Word e PDF...
                  </>
                ) : (
                  'Gerar documento'
                )}
              </Button>
            </div>
          </form>
        )}
      </Card>

      <div className="sticky top-6">
        <DocumentPreview
          templateName={template.name}
          category={template.category}
          variables={variables}
          values={watchedValues}
          generated={status === 'success'}
        />
      </div>
    </div>
  )
}
