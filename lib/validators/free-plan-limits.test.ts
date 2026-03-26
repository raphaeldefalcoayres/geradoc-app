import { describe, it, expect } from 'vitest'
import { checkFreePlanLimits } from './free-plan-limits'

describe('checkFreePlanLimits', () => {
  it('allows first category usage', () => {
    const r = checkFreePlanLimits({
      usage: { categoryInUse: null, distinctTemplateCount: 0 },
      nextTemplate: { id: 't1', category: 'A' },
      nextDistinctTemplateCount: 1,
    })

    expect(r).toEqual({ allowed: true })
  })

  it('blocks different category after first use', () => {
    const r = checkFreePlanLimits({
      usage: { categoryInUse: 'A', distinctTemplateCount: 1 },
      nextTemplate: { id: 't2', category: 'B' },
      nextDistinctTemplateCount: 2,
    })

    expect(r).toEqual({ allowed: false, reason: 'CATEGORY_LIMIT' })
  })

  it('blocks when exceeding 50 distinct templates', () => {
    const r = checkFreePlanLimits({
      usage: { categoryInUse: 'A', distinctTemplateCount: 50 },
      nextTemplate: { id: 't51', category: 'A' },
      nextDistinctTemplateCount: 51,
    })

    expect(r).toEqual({ allowed: false, reason: 'TEMPLATE_LIMIT' })
  })
})
