'use client'

import { TemplateVariable } from '@/lib/types/database'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { UseFormRegister, FieldErrors } from 'react-hook-form'

interface VariableFieldProps {
  variable: TemplateVariable
  register: UseFormRegister<Record<string, string>>
  errors: FieldErrors<Record<string, string>>
}

export function VariableField({ variable, register, errors }: VariableFieldProps) {
  const error = errors[variable.name]?.message as string | undefined

  if (variable.type === 'textarea') {
    return (
      <Textarea
        id={variable.name}
        label={variable.label}
        placeholder={`Digite ${variable.label.toLowerCase()}...`}
        required={variable.required}
        error={error}
        {...register(variable.name)}
      />
    )
  }

  const inputType = ({
    text: 'text',
    number: 'number',
    date: 'date',
    email: 'email',
    currency: 'text',
    cpf_cnpj: 'text',
  } as Record<string, string>)[variable.type] || 'text'

  return (
    <Input
      id={variable.name}
      type={inputType}
      label={variable.label}
      placeholder={`Digite ${variable.label.toLowerCase()}...`}
      required={variable.required}
      error={error}
      {...register(variable.name)}
    />
  )
}
