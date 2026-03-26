# GERADOC — SYSTEM ARCHITECTURE

Next.js 16 • React 19 • Supabase • TailwindCSS

Este documento define a arquitetura do app Geradocs.

Objetivo:

- manter o projeto organizado
- evitar acoplamento alto
- facilitar execução one-shot pelo Claude Code
- permitir evolução futura sem refatoração grande

---

# 1. VISÃO GERAL

O Geradocs App é um sistema de geração de documentos a partir de templates.

Fluxo principal:

Login
→ Dashboard
→ Escolher template
→ Preencher formulário
→ Gerar documento
→ Salvar arquivo
→ Baixar documento

---

# 2. STACK

Frontend + Backend

```txt
Next.js 16
React 19
TypeScript
TailwindCSS
```

Backend interno

```txt
Route Handlers do Next.js
Server Actions onde fizer sentido
```

Banco e auth

```txt
Supabase
```

Storage

```txt
Supabase Storage
```

Geração DOCX

```txt
docxtemplater
pizzip
```

Validação

```txt
zod
```

Formulários

```txt
react-hook-form
```

---

# 3. PRINCÍPIOS DE ARQUITETURA

## 3.1 Separação por domínio

Separar a aplicação por domínio funcional, não por tipo técnico puro.

Exemplo:

- auth
- templates
- documents
- dashboard

## 3.2 Server-first

Sempre preferir:

- Server Components
- Server Actions
- Route Handlers

Só usar Client Components quando realmente precisar:

- formulário interativo
- estados locais
- feedback de loading
- upload

## 3.3 UI desacoplada da lógica

Separar:

- componentes visuais
- hooks de formulário
- serviços
- acesso ao Supabase

## 3.4 Escalável sem virar monólito bagunçado

Cada domínio deve ter:

- types
- services
- validators
- components

---

# 4. ESTRUTURA DE PASTAS

```txt
src/
  app/
    (auth)/
      login/
        page.tsx
      register/
        page.tsx

    (app)/
      dashboard/
        page.tsx
      templates/
        page.tsx
      generate/
        [slug]/
          page.tsx
      documents/
        page.tsx

    api/
      generate/
        route.ts

    layout.tsx
    globals.css

  components/
    ui/
      button.tsx
      card.tsx
      badge.tsx
      input.tsx
      textarea.tsx
      select.tsx
      shell.tsx
      page-header.tsx

    layout/
      app-sidebar.tsx
      app-header.tsx
      app-shell.tsx

    dashboard/
      stats-cards.tsx
      recent-documents.tsx
      template-shortcuts.tsx

    templates/
      template-card.tsx
      template-grid.tsx

    generate/
      dynamic-template-form.tsx
      variable-field.tsx
      generate-submit-button.tsx

    documents/
      document-card.tsx
      document-list.tsx

    auth/
      login-form.tsx
      register-form.tsx

  lib/
    supabase/
      client.ts
      server.ts
      middleware.ts

    services/
      templates/
        get-templates.ts
        get-template-by-slug.ts
      documents/
        create-document.ts
        list-user-documents.ts
        upload-generated-file.ts
      generation/
        generate-docx.ts
        map-template-variables.ts

    validators/
      auth.ts
      template-generation.ts

    types/
      database.ts
      template.ts
      document.ts
      auth.ts

    utils/
      cn.ts
      format-date.ts
      download.ts

  content/
    templates/
      metadata.json

  public/
    templates/
      contrato_freelancer.docx
      contrato_prestacao_servicos.docx
      contrato_locacao.docx
      proposta_comercial.docx
      acordo_confidencialidade.docx
```

---

# 5. APP ROUTER STRUCTURE

## Rotas públicas

```txt
/login
/register
```

## Rotas autenticadas

```txt
/dashboard
/templates
/generate/[slug]
/documents
```

## API

```txt
/api/generate
```

---

# 6. AUTENTICAÇÃO

Usar Supabase Auth.

Fluxo:

### Registro

Usuário cria conta com:

- email
- senha

### Login

Usuário entra com:

- email
- senha

### Sessão

Sessão gerenciada por Supabase.

### Proteção de rotas

Rotas autenticadas:

- dashboard
- templates
- generate
- documents

devem exigir sessão válida.

---

# 7. DOMÍNIO: TEMPLATES

## Objetivo

Armazenar templates disponíveis para geração.

## Fonte inicial

Templates seedados no banco.

## Tabela

templates

Campos:

- id
- name
- slug
- category
- description
- template_file
- created_at

## Regra

Cada template tem um arquivo DOCX base.

---

# 8. DOMÍNIO: TEMPLATE VARIABLES

## Objetivo

Definir quais campos o formulário deve renderizar.

## Tabela

template_variables

Campos:

- id
- template_id
- name
- label
- type
- required

## Exemplo

```txt
cliente_nome
cliente_documento
descricao_servico
valor
data
prazo
```

## Tipos permitidos

```txt
text
textarea
number
date
email
currency
cpf_cnpj
```

---

# 9. DOMÍNIO: DOCUMENT GENERATION

## Objetivo

Gerar o arquivo final com base no template e nos dados preenchidos.

## Fluxo interno

1. Usuário escolhe template
2. App busca template por slug
3. App busca variáveis do template
4. Renderiza formulário
5. Usuário envia dados
6. API valida payload
7. Sistema abre arquivo DOCX base
8. docxtemplater substitui placeholders
9. Arquivo gerado é enviado para Supabase Storage
10. Registro é salvo na tabela documents
11. Usuário recebe link para download

---

# 10. DOMÍNIO: DOCUMENTS

## Objetivo

Guardar histórico de arquivos gerados pelo usuário.

## Tabela

documents

Campos:

- id
- user_id
- template_id
- data
- file_url
- created_at

## Funções

- listar documentos do usuário
- baixar novamente
- mostrar template usado
- mostrar data de geração

---

# 11. API / GENERATE

## Endpoint

```txt
POST /api/generate
```

## Input

```json
{
  "templateSlug": "contrato_freelancer",
  "data": {
    "cliente_nome": "João Silva",
    "cliente_documento": "123.456.789-00",
    "descricao_servico": "Desenvolvimento de site institucional",
    "valor": "R$ 3.000,00",
    "prazo": "30 dias"
  }
}
```

## Fluxo do handler

1. validar sessão
2. validar body com zod
3. buscar template por slug
4. buscar variáveis do template
5. garantir que campos obrigatórios existem
6. gerar DOCX
7. salvar no storage
8. inserir em documents
9. retornar url e metadata

## Output

```json
{
  "success": true,
  "fileUrl": "https://...",
  "documentId": "uuid"
}
```

---

# 12. GERAÇÃO DOCX

## Bibliotecas

- pizzip
- docxtemplater

## Função principal

`generateDocx(templateFilePath, data)`

## Regras

- placeholders seguem padrão simples
- nomes devem bater com template_variables.name

Exemplo no DOCX:

```txt
{{cliente_nome}}
{{valor}}
{{prazo}}
```

## Responsabilidade

A função de geração deve:

- abrir template base
- aplicar dados
- devolver buffer final

---

# 13. STORAGE

Usar Supabase Storage.

Bucket sugerido:

```txt
documents
```

Estrutura sugerida dos arquivos:

```txt
documents/{user_id}/{document_id}.docx
```

Vantagens:

- organização
- isolamento por usuário
- URLs previsíveis

---

# 14. UI / LAYOUT

O app deve seguir estritamente o `DESIGN_SYSTEM.md`.

Referência obrigatória para:

- cores
- tipografia
- radius
- sombras
- botões
- cards
- spacing
- animações

## Direção visual

Mesmo DNA da landing:

- outer background escuro
- shell clara
- acento azul
- superfícies limpas
- design premium
- nada genérico

## Tipografia

- Bricolage Grotesque para headings
- Montserrat para body/UI

## Tokens principais

Seguir exatamente os tokens do arquivo de design system. :contentReference[oaicite:0]{index=0}

---

# 15. LAYOUT DAS TELAS

## Login / Register

Tela split:

- lado esquerdo: branding + mensagem
- lado direito: card de formulário

## Dashboard

Estrutura:

- sidebar esquerda
- header superior
- conteúdo principal em cards

## Templates

Grid de cards com:

- nome
- categoria
- descrição
- botão gerar

## Generate

Tela com:

- título do template
- descrição curta
- formulário dinâmico
- preview opcional no futuro
- botão gerar

## Documents

Lista dos documentos gerados com:

- nome
- template
- data
- botão download

---

# 16. SERVER / CLIENT BOUNDARY

## Server Components

Usar para:

- páginas
- carregamento de templates
- listagem de documentos
- dashboard

## Client Components

Usar apenas para:

- login form
- register form
- dynamic form generation
- submit state
- feedback interativo

---

# 17. VALIDAÇÃO

Criar validators com zod.

## auth.ts

- email válido
- senha mínima

## template-generation.ts

- templateSlug obrigatório
- data objeto obrigatório
- campos obrigatórios precisam existir

---

# 18. ERROS E FEEDBACK

Estados obrigatórios:

- loading
- success
- error

## Geração

Durante geração:

- botão desabilitado
- texto "Gerando documento..."

## Erro

Mostrar mensagem clara:

```txt
Não foi possível gerar o documento. Tente novamente.
```

---

# 19. SEGURANÇA

## Nunca confiar no client

Toda validação importante deve existir no servidor.

## Sessão obrigatória

Usuário precisa estar autenticado para gerar e listar documentos.

## Storage seguro

Arquivos devem ser vinculados ao usuário.

## Sem secrets no client

Apenas publishable key no client.
Qualquer segredo sensível fica em env server-only.

---

# 20. SQL — TABELAS

```sql
create extension if not exists pgcrypto;

create table if not exists templates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category text not null,
  description text,
  template_file text not null,
  created_at timestamp with time zone default now()
);

create table if not exists template_variables (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references templates(id) on delete cascade,
  name text not null,
  label text not null,
  type text not null,
  required boolean not null default true
);

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  template_id uuid not null references templates(id) on delete cascade,
  data jsonb not null,
  file_url text not null,
  created_at timestamp with time zone default now()
);

create index if not exists idx_templates_slug on templates(slug);
create index if not exists idx_template_variables_template_id on template_variables(template_id);
create index if not exists idx_documents_user_id on documents(user_id);
create index if not exists idx_documents_template_id on documents(template_id);
```

---

# 21. SQL — SEEDS

```sql
insert into templates (name, slug, category, description, template_file)
values
  ('Contrato Freelancer', 'contrato_freelancer', 'Freelancer', 'Modelo para formalizar serviços freelancer.', 'templates/contrato_freelancer.docx'),
  ('Contrato de Prestação de Serviços', 'contrato_prestacao_servicos', 'Serviços', 'Modelo para contratação de serviços em geral.', 'templates/contrato_prestacao_servicos.docx'),
  ('Contrato de Locação', 'contrato_locacao', 'Imobiliário', 'Modelo para locação de imóvel.', 'templates/contrato_locacao.docx'),
  ('Proposta Comercial', 'proposta_comercial', 'Empresas', 'Modelo de proposta comercial profissional.', 'templates/proposta_comercial.docx'),
  ('Acordo de Confidencialidade', 'acordo_confidencialidade', 'Tecnologia', 'Modelo de NDA para proteção de informações.', 'templates/acordo_confidencialidade.docx')
on conflict (slug) do nothing;
```

Depois inserir variáveis relacionando pelos slugs.

```sql
insert into template_variables (template_id, name, label, type, required)
select t.id, v.name, v.label, v.type, v.required
from templates t
join (
  values
    ('contrato_freelancer', 'cliente_nome', 'Nome do cliente', 'text', true),
    ('contrato_freelancer', 'cliente_documento', 'CPF/CNPJ do cliente', 'text', true),
    ('contrato_freelancer', 'descricao_servico', 'Descrição do serviço', 'textarea', true),
    ('contrato_freelancer', 'valor', 'Valor do contrato', 'text', true),
    ('contrato_freelancer', 'prazo', 'Prazo de entrega', 'text', false),

    ('contrato_prestacao_servicos', 'contratante_nome', 'Nome do contratante', 'text', true),
    ('contrato_prestacao_servicos', 'contratado_nome', 'Nome do contratado', 'text', true),
    ('contrato_prestacao_servicos', 'descricao_servico', 'Descrição do serviço', 'textarea', true),
    ('contrato_prestacao_servicos', 'valor', 'Valor', 'text', true),
    ('contrato_prestacao_servicos', 'vigencia', 'Vigência', 'text', false),

    ('contrato_locacao', 'locador_nome', 'Nome do locador', 'text', true),
    ('contrato_locacao', 'locatario_nome', 'Nome do locatário', 'text', true),
    ('contrato_locacao', 'endereco_imovel', 'Endereço do imóvel', 'textarea', true),
    ('contrato_locacao', 'valor_aluguel', 'Valor do aluguel', 'text', true),
    ('contrato_locacao', 'prazo_locacao', 'Prazo da locação', 'text', true),

    ('proposta_comercial', 'cliente_nome', 'Nome do cliente', 'text', true),
    ('proposta_comercial', 'servico', 'Serviço ou proposta', 'textarea', true),
    ('proposta_comercial', 'valor', 'Valor da proposta', 'text', true),
    ('proposta_comercial', 'validade', 'Validade da proposta', 'text', false),

    ('acordo_confidencialidade', 'parte_um', 'Parte 1', 'text', true),
    ('acordo_confidencialidade', 'parte_dois', 'Parte 2', 'text', true),
    ('acordo_confidencialidade', 'objeto', 'Objeto da confidencialidade', 'textarea', true),
    ('acordo_confidencialidade', 'prazo', 'Prazo', 'text', false)
) as v(slug, name, label, type, required)
on t.slug = v.slug;
```

---

# 22. ROADMAP DE IMPLEMENTAÇÃO

## Etapa 1

Criar projeto Next 16 com Tailwind e estrutura base.

## Etapa 2

Configurar fontes, tokens e layout seguindo o design system.

## Etapa 3

Configurar Supabase client/server + auth.

## Etapa 4

Criar e rodar SQL das tabelas e seeds.

## Etapa 5

Criar login/register.

## Etapa 6

Criar dashboard base.

## Etapa 7

Criar biblioteca de templates.

## Etapa 8

Criar tela dinâmica de geração.

## Etapa 9

Criar API de geração DOCX.

## Etapa 10

Subir arquivos no Supabase Storage e salvar histórico.

## Etapa 11

Criar listagem de documentos.

## Etapa 12

Refino visual e states.

---

# 23. CRITÉRIOS DE ACEITE

O app está pronto quando:

- login funciona
- registro funciona
- rotas protegidas funcionam
- dashboard existe
- templates são listados do banco
- formulário dinâmico funciona
- DOCX é gerado corretamente
- arquivo vai para storage
- histórico aparece em /documents
- visual segue o design system
- estrutura está limpa e modular

---

# 24. FUTURO

Próximas evoluções possíveis:

- export PDF
- editor de templates
- assinatura digital
- IA para criação de contratos
- multi-tenant / workspaces
- billing
