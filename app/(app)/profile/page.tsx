'use client'

import { PageHeader } from '@/components/ui/page-header'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase/client'
import { normalizeWhatsapp } from '@/lib/utils/user-display'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo, useState } from 'react'
import { Controller, type Control, useForm } from 'react-hook-form'
import { z } from 'zod'

const companyTypeOptions = [
  { value: 'mei', label: 'MEI' },
  { value: 'ltda', label: 'LTDA' },
  { value: 'sa', label: 'S/A' },
  { value: 'outro', label: 'Outro' },
] as const

type CompanyType = (typeof companyTypeOptions)[number]['value']

const nicheOptions = [
  { value: 'advogado', label: 'Advogado(a)' },
  { value: 'freelancer', label: 'Freelancer' },
  { value: 'imobiliario', label: 'Imobiliário' },
  { value: 'tecnologia', label: 'Tecnologia' },
  { value: 'servicos', label: 'Serviços' },
  { value: 'empresas', label: 'Empresas' },
  { value: 'outro', label: 'Outro' },
] as const

type Niche = (typeof nicheOptions)[number]['value']

type Option = { value: string; label: string }

function OptionButtonsField<T extends string>(props: {
  title: string
  name: string
  control: Control<any>
  options: readonly Option[]
  error?: string
  columnsClassName?: string
}) {
  const { title, name, control, options, error, columnsClassName } = props

  return (
    <div className="flex flex-col gap-2">
      <div className="text-sm font-medium text-text-primary font-body">{title}</div>
      <Controller
        control={control}
        name={name as any}
        render={({ field }) => (
          <div className={columnsClassName ?? 'grid grid-cols-2 md:grid-cols-4 gap-2'}>
            {options.map((opt) => {
              const selected = field.value === opt.value
              const styles = selected
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-white text-text-secondary hover:text-text-primary hover:bg-surface-3'
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => field.onChange(opt.value)}
                  className={[
                    'px-3 py-2 rounded-lg border text-sm font-semibold font-body transition-colors duration-150',
                    styles,
                  ].join(' ')}
                >
                  {opt.label}
                </button>
              )
            })}
          </div>
        )}
      />
      {error && <p className="text-xs text-red-500 font-body">{error}</p>}
    </div>
  )
}

const profileSchema = z.object({
  fullName: z.string().trim().min(2, 'Informe seu nome'),
  companyType: z.enum(companyTypeOptions.map((o) => o.value) as [CompanyType, ...CompanyType[]], {
    message: 'Selecione um tipo de empresa',
  }),
  niche: z.enum(nicheOptions.map((o) => o.value) as [Niche, ...Niche[]], {
    message: 'Selecione um nicho',
  }),
  whatsapp: z
    .string()
    .trim()
    .min(1, 'Informe seu WhatsApp')
    .transform((v) => normalizeWhatsapp(v))
    .refine((v) => v.length >= 10 && v.length <= 14, 'WhatsApp inválido'),
})

type ProfileFormData = z.infer<typeof profileSchema>

export default function ProfilePage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)

  const defaultValues = useMemo<ProfileFormData>(
    () => ({ fullName: '', companyType: 'outro', niche: 'outro', whatsapp: '' }),
    []
  )

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormData>({
    defaultValues,
    resolver: zodResolver(profileSchema),
    mode: 'onSubmit',
  })

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setLoadError(null)

      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session) {
        setLoading(false)
        setLoadError('Sessão inválida. Faça login novamente.')
        return
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('full_name, company_type, niche, whatsapp')
        .eq('id', session.user.id)
        .maybeSingle()

      if (error) {
        setLoading(false)
        setLoadError('Não foi possível carregar seu perfil.')
        return
      }

      reset({
        fullName: (data?.full_name as string | undefined) ?? '',
        companyType: (data?.company_type as CompanyType | undefined) ?? 'outro',
        niche: (data?.niche as Niche | undefined) ?? 'outro',
        whatsapp: (data?.whatsapp as string | undefined) ?? '',
      })

      setLoading(false)
    }

    load()
  }, [reset])

  const onSubmit = async (values: ProfileFormData) => {
    setSaving(true)
    setSaveError(null)

    const {
      data: { session },
    } = await supabase.auth.getSession()

    if (!session) {
      setSaving(false)
      setSaveError('Sessão inválida. Faça login novamente.')
      return
    }

    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: values.fullName,
        company_type: values.companyType,
        niche: values.niche,
        whatsapp: values.whatsapp,
      })
      .eq('id', session.user.id)

    if (error) {
      setSaving(false)
      setSaveError('Não foi possível salvar. Tente novamente.')
      return
    }

    reset(values)
    setSaving(false)
  }

  let content: React.ReactNode
  if (loading) {
    content = (
      <div className="flex justify-center py-14">
        <div className="w-8 h-8 border-2 border-border border-t-accent rounded-full animate-spin" />
      </div>
    )
  } else if (loadError) {
    content = <div className="text-sm text-red-500 font-body">{loadError}</div>
  } else {
    content = (
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
        <Input
          id="fullName"
          label="Nome"
          placeholder="Ex: Rafael Ayres"
          error={errors.fullName?.message}
          {...register('fullName')}
        />

        <OptionButtonsField<CompanyType>
          title="Tipo de empresa"
          name="companyType"
          control={control}
          options={companyTypeOptions}
          error={errors.companyType?.message}
        />

        <OptionButtonsField<Niche>
          title="Nicho"
          name="niche"
          control={control}
          options={nicheOptions}
          error={errors.niche?.message}
        />

        <Input
          id="whatsapp"
          label="WhatsApp"
          placeholder="Ex: (11) 91234-5678"
          inputMode="tel"
          error={errors.whatsapp?.message}
          {...register('whatsapp')}
        />

        {saveError && <div className="text-sm text-red-500 font-body">{saveError}</div>}

        <div className="flex items-center gap-3">
          <Button type="submit" loading={saving} disabled={!isDirty}>
            Salvar
          </Button>
          {!isDirty && !saving && <span className="text-sm text-text-muted font-body">Tudo certo por aqui.</span>}
        </div>
      </form>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        badge="Perfil"
        title="Complete seu perfil"
        subtitle="Esses dados serão usados para personalizar sua experiência."
      />

      <Card className="p-6 md:p-8 max-w-[760px]">
        {content}
      </Card>
    </div>
  )
}

