import { describe, it, expect } from 'vitest'
import { generateSchema } from './template-generation'

describe('generateSchema', () => {
  it('defaults to docx when no format is provided', () => {
    const r = generateSchema.safeParse({ templateSlug: 'contrato', data: { a: 'b' } })
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.formats).toEqual(['docx'])
  })

  it('deduplicates formats and preserves order', () => {
    const r = generateSchema.safeParse({
      templateSlug: 'x',
      data: {},
      formats: ['docx', 'pdf', 'docx'],
    })
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.formats).toEqual(['docx', 'pdf'])
  })

  it('respects single format field', () => {
    const r = generateSchema.safeParse({
      templateSlug: 'x',
      data: {},
      format: 'pdf',
    })
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.formats).toEqual(['pdf'])
  })
})
