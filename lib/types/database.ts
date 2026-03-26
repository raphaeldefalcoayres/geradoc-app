export type VariableType = 'text' | 'textarea' | 'number' | 'date' | 'email' | 'currency' | 'cpf_cnpj'

export interface Template {
  id: string
  name: string
  slug: string
  category: string
  description: string | null
  template_file: string
  created_at: string
}

export interface TemplateVariable {
  id: string
  template_id: string
  name: string
  label: string
  type: VariableType
  required: boolean
}

export interface Document {
  id: string
  user_id: string
  template_id: string
  data: Record<string, string>
  file_url: string
  pdf_url?: string | null
  created_at: string
  templates?: Template
}
