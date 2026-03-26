import { NextRequest, NextResponse } from 'next/server'
import { generateSchema } from '@/lib/validators/template-generation'
import { persistGeneratedDocument } from '@/lib/services/documents/persist-generated-document'
import { generateProfessionalDocx } from '@/lib/services/generation/generate-docx-professional'
import { generatePdf } from '@/lib/services/generation/generate-pdf'
import {
  createServiceRoleClient,
  createAuthenticatedClient,
  createServerClient,
  getStorageClientForUploads,
  hasValidServiceRoleKey,
} from '@/lib/supabase/server'
import { randomUUID } from 'node:crypto'

function decodeJwtClaims(token?: string) {
  if (!token) return null
  const parts = token.split('.')
  if (parts.length < 2) return null
  try {
    const payload = parts[1]
    const json = Buffer.from(payload, 'base64url').toString('utf8')
    return JSON.parse(json) as Record<string, unknown>
  } catch {
    return null
  }
}

async function resolveUserAndClient(accessToken?: string) {
  if (hasValidServiceRoleKey()) {
    const adminClient = createServiceRoleClient()
    if (accessToken) {
      const { data: { user } } = await adminClient.auth.getUser(accessToken)
      return { client: adminClient, userId: user?.id ?? null }
    }
    return { client: adminClient, userId: null }
  }

  if (accessToken) {
    const client = createAuthenticatedClient(accessToken)
    const { data: { user } } = await client.auth.getUser(accessToken)
    return { client, userId: user?.id ?? null }
  }

  return { client: createServerClient(), userId: null }
}

function mimeFor(fmt: 'docx' | 'pdf') {
  return fmt === 'pdf'
    ? 'application/pdf'
    : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = generateSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: 'Dados inválidos' }, { status: 400 })
    }

    const { templateSlug, data, formats } = parsed.data

    const authHeader = req.headers.get('authorization')
    const accessToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined
    const accessClaims = decodeJwtClaims(accessToken)

    const { client, userId } = await resolveUserAndClient(accessToken)
    const storageClient = getStorageClientForUploads(accessToken)

    const { data: template, error: templateError } = await client
      .from('templates')
      .select('*')
      .eq('slug', templateSlug)
      .single()

    if (templateError || !template) {
      console.error('Template fetch error:', templateError)
      return NextResponse.json({ error: 'Template não encontrado' }, { status: 404 })
    }

    if (formats.length > 1 && !userId) {
      return NextResponse.json(
        { error: 'Para gerar Word e PDF juntos, faça login.' },
        { status: 401 }
      )
    }

    async function generateBuffer(fmt: 'docx' | 'pdf') {
      if (fmt === 'pdf') {
        return generatePdf(templateSlug, data as Record<string, string>)
      }
      return generateProfessionalDocx(templateSlug, data as Record<string, string>)
    }

    const buffers = new Map<'docx' | 'pdf', Buffer>()
    for (const fmt of formats) {
      buffers.set(fmt, await generateBuffer(fmt))
    }

    if (!userId) {
      const fmt = formats[0]
      const buffer = buffers.get(fmt)!
      return new NextResponse(new Uint8Array(buffer), {
        headers: {
          'Content-Type': mimeFor(fmt),
          'Content-Disposition': `attachment; filename="${templateSlug}.${fmt === 'pdf' ? 'pdf' : 'docx'}"`,
        },
      })
    }

    const documentId = randomUUID()
    let docxUrl: string | null = null
    let pdfUrl: string | null = null

    for (const fmt of formats) {
      const buffer = buffers.get(fmt)!
      const ext = fmt === 'pdf' ? 'pdf' : 'docx'
      const storagePath = `${userId}/${documentId}.${ext}`

      const { error: uploadError } = await storageClient.storage
        .from('documents')
        .upload(storagePath, buffer, { contentType: mimeFor(fmt), upsert: true })

      if (uploadError) {
        console.error('Storage upload failed:', uploadError.message)
        continue
      }

      const { data: urlData } = storageClient.storage.from('documents').getPublicUrl(storagePath)
      if (fmt === 'docx') docxUrl = urlData.publicUrl
      else pdfUrl = urlData.publicUrl
    }

    const primaryUrl = docxUrl ?? pdfUrl

    const responsePayload = {
      success: true as const,
      docxUrl,
      pdfUrl,
      fileUrl: docxUrl ?? pdfUrl,
      documentId,
    }

    if (primaryUrl) {
      await persistGeneratedDocument(client, {
        id: documentId,
        user_id: userId,
        template_id: template.id,
        data,
        file_url: docxUrl ?? pdfUrl!,
        pdf_url: docxUrl && pdfUrl ? pdfUrl : null,
      }, { accessClaims })
      return NextResponse.json(responsePayload)
    }

    const fmt = formats[0]
    const buffer = buffers.get(fmt)!
    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        'Content-Type': mimeFor(fmt),
        'Content-Disposition': `attachment; filename="${templateSlug}.${fmt === 'pdf' ? 'pdf' : 'docx'}"`,
      },
    })
  } catch (err) {
    console.error('Generate error:', err)
    return NextResponse.json(
      { error: 'Não foi possível gerar o documento. Tente novamente.' },
      { status: 500 }
    )
  }
}
