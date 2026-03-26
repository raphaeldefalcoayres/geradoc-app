import { z } from 'zod'

export const generateSchema = z
  .object({
    templateSlug: z.string().min(1, 'Template obrigatório'),
    data: z.record(z.string(), z.string()),
    formats: z.array(z.enum(['docx', 'pdf'])).optional(),
    format: z.enum(['docx', 'pdf']).optional(),
  })
  .transform((raw) => {
    const formats =
      raw.formats && raw.formats.length > 0
        ? [...new Set(raw.formats)]
        : [raw.format ?? 'docx']
    return {
      templateSlug: raw.templateSlug,
      data: raw.data,
      formats,
    }
  })

export type GenerateFormData = z.infer<typeof generateSchema>
