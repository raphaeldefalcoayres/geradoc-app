-- Run this in Supabase SQL editor (Dashboard > SQL Editor)

-- Enable pgcrypto for UUID generation
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Templates table
CREATE TABLE IF NOT EXISTS templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  description TEXT,
  template_file TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Template variables table
CREATE TABLE IF NOT EXISTS template_variables (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id UUID NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  label TEXT NOT NULL,
  type TEXT NOT NULL,
  required BOOLEAN NOT NULL DEFAULT TRUE
);

-- Documents table
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  template_id UUID NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
  data JSONB NOT NULL,
  file_url TEXT NOT NULL,
  pdf_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_templates_slug ON templates(slug);
CREATE INDEX IF NOT EXISTS idx_template_variables_template_id ON template_variables(template_id);
CREATE INDEX IF NOT EXISTS idx_documents_user_id ON documents(user_id);

-- RLS Policies
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE template_variables ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Templates: anyone can read
CREATE POLICY "Templates are publicly readable" ON templates
  FOR SELECT USING (true);

-- Template variables: anyone can read
CREATE POLICY "Template variables are publicly readable" ON template_variables
  FOR SELECT USING (true);

-- Documents: users can only see their own
CREATE POLICY "Users can view their own documents" ON documents
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own documents" ON documents
  FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id::text = 'anonymous');

-- Seed templates
INSERT INTO templates (name, slug, category, description, template_file)
VALUES
  ('Contrato Freelancer', 'contrato_freelancer', 'Freelancer', 'Modelo para formalizar serviços freelancer com proteção jurídica.', 'templates/contrato_freelancer.docx'),
  ('Contrato de Prestação de Serviços', 'contrato_prestacao_servicos', 'Serviços', 'Modelo completo para contratação de serviços em geral.', 'templates/contrato_prestacao_servicos.docx'),
  ('Contrato de Locação', 'contrato_locacao', 'Imobiliário', 'Modelo de contrato para locação de imóvel residencial ou comercial.', 'templates/contrato_locacao.docx'),
  ('Proposta Comercial', 'proposta_comercial', 'Empresas', 'Modelo de proposta comercial profissional para clientes.', 'templates/proposta_comercial.docx'),
  ('Acordo de Confidencialidade', 'acordo_confidencialidade', 'Tecnologia', 'Modelo de NDA para proteção de informações confidenciais.', 'templates/acordo_confidencialidade.docx')
ON CONFLICT (slug) DO NOTHING;

-- Seed template variables
INSERT INTO template_variables (template_id, name, label, type, required)
SELECT t.id, v.name, v.label, v.type::text, v.required
FROM templates t
JOIN (
  VALUES
    -- contrato_freelancer
    ('contrato_freelancer', 'cliente_nome', 'Nome do cliente', 'text', true),
    ('contrato_freelancer', 'cliente_documento', 'CPF/CNPJ do cliente', 'text', true),
    ('contrato_freelancer', 'descricao_servico', 'Descrição do serviço', 'textarea', true),
    ('contrato_freelancer', 'valor', 'Valor do contrato', 'text', true),
    ('contrato_freelancer', 'prazo', 'Prazo de entrega', 'text', false),

    -- contrato_prestacao_servicos
    ('contrato_prestacao_servicos', 'contratante_nome', 'Nome do contratante', 'text', true),
    ('contrato_prestacao_servicos', 'contratado_nome', 'Nome do contratado', 'text', true),
    ('contrato_prestacao_servicos', 'descricao_servico', 'Descrição do serviço', 'textarea', true),
    ('contrato_prestacao_servicos', 'valor', 'Valor', 'text', true),
    ('contrato_prestacao_servicos', 'vigencia', 'Vigência', 'text', false),

    -- contrato_locacao
    ('contrato_locacao', 'locador_nome', 'Nome do locador', 'text', true),
    ('contrato_locacao', 'locatario_nome', 'Nome do locatário', 'text', true),
    ('contrato_locacao', 'endereco_imovel', 'Endereço do imóvel', 'textarea', true),
    ('contrato_locacao', 'valor_aluguel', 'Valor do aluguel', 'text', true),
    ('contrato_locacao', 'prazo_locacao', 'Prazo da locação', 'text', true),

    -- proposta_comercial
    ('proposta_comercial', 'cliente_nome', 'Nome do cliente', 'text', true),
    ('proposta_comercial', 'servico', 'Serviço ou proposta detalhada', 'textarea', true),
    ('proposta_comercial', 'valor', 'Valor da proposta', 'text', true),
    ('proposta_comercial', 'validade', 'Validade da proposta', 'text', false),

    -- acordo_confidencialidade
    ('acordo_confidencialidade', 'parte_um', 'Parte 1 (nome completo ou empresa)', 'text', true),
    ('acordo_confidencialidade', 'parte_dois', 'Parte 2 (nome completo ou empresa)', 'text', true),
    ('acordo_confidencialidade', 'objeto', 'Objeto da confidencialidade', 'textarea', true),
    ('acordo_confidencialidade', 'prazo', 'Prazo de confidencialidade', 'text', false)
) AS v(slug, name, label, type, required)
ON t.slug = v.slug;

-- Storage bucket for documents (run separately if needed)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('documents', 'documents', true) ON CONFLICT DO NOTHING;
