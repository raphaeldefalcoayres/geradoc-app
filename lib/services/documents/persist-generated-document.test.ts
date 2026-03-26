import { describe, it, expect, vi } from 'vitest'
import { persistGeneratedDocument } from './persist-generated-document'

describe('persistGeneratedDocument', () => {
  it('inserts without pdf_url when two-step is needed', async () => {
    const insert = vi.fn()
    insert
      .mockResolvedValueOnce({ error: { message: 'column pdf_url does not exist' } })
      .mockResolvedValueOnce({ error: null })

    const client = {
      from: () => ({ insert }),
    }

    await persistGeneratedDocument(client as never, {
      id: 'id-1',
      user_id: 'u1',
      template_id: 't1',
      data: { a: 'b' },
      file_url: 'https://x/docx',
      pdf_url: 'https://x/pdf',
    })

    expect(insert).toHaveBeenCalledTimes(2)
    expect(insert.mock.calls[0][0]).toMatchObject({ pdf_url: 'https://x/pdf' })
    expect(insert.mock.calls[1][0]).not.toHaveProperty('pdf_url')
  })

  it('skips pdf insert when pdf_url is null', async () => {
    const insert = vi.fn().mockResolvedValue({ error: null })
    const client = { from: () => ({ insert }) }

    await persistGeneratedDocument(client as never, {
      id: 'id-1',
      user_id: 'u1',
      template_id: 't1',
      data: {},
      file_url: 'https://x/docx',
      pdf_url: null,
    })

    expect(insert).toHaveBeenCalledTimes(1)
    expect(insert.mock.calls[0][0]).not.toHaveProperty('pdf_url')
  })
})
