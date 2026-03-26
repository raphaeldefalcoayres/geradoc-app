import { FileText, Layout } from 'lucide-react'

interface StatsCardsProps {
  totalDocuments: number
  totalTemplates: number
}

export function StatsCards({ totalDocuments, totalTemplates }: StatsCardsProps) {
  const stats = [
    {
      label: 'Documentos gerados',
      value: totalDocuments,
      icon: FileText,
      color: 'text-accent',
      bg: 'bg-accent-light',
    },
    {
      label: 'Templates disponíveis',
      value: totalTemplates,
      icon: Layout,
      color: 'text-text-muted',
      bg: 'bg-surface-3',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div key={stat.label} className="bg-white border border-border rounded-card shadow-card p-8 flex items-center gap-5">
            <div className={`w-12 h-12 rounded-[12px] ${stat.bg} flex items-center justify-center`}>
              <Icon className={`w-5 h-5 ${stat.color}`} strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-text-primary leading-none tracking-tight">
                {stat.value}
              </p>
              <p className="font-body text-sm text-text-muted mt-1">{stat.label}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
