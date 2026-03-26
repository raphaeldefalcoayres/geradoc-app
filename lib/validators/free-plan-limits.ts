export type FreePlanUsage = {
  categoryInUse: string | null
  distinctTemplateCount: number
}

export type TemplateInfo = {
  id: string
  category: string
}

export type FreePlanLimitResult =
  | { allowed: true }
  | { allowed: false; reason: 'CATEGORY_LIMIT' | 'TEMPLATE_LIMIT' }

export function checkFreePlanLimits(input: {
  usage: FreePlanUsage
  nextTemplate: TemplateInfo
  nextDistinctTemplateCount: number
}): FreePlanLimitResult {
  const { usage, nextTemplate, nextDistinctTemplateCount } = input

  if (usage.categoryInUse && usage.categoryInUse !== nextTemplate.category) {
    return { allowed: false, reason: 'CATEGORY_LIMIT' }
  }

  if (nextDistinctTemplateCount > 50) {
    return { allowed: false, reason: 'TEMPLATE_LIMIT' }
  }

  return { allowed: true }
}
