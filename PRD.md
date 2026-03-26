You are implementing the Geradocs App.

IMPORTANT:
A landing page already exists.

Now we are implementing the application itself.

The app must use the design system defined in the file:

DESIGN_SYSTEM.md

You must follow it exactly for colors, spacing, typography, shadows and components.

The design system defines:

color tokens
typography
radius
animations
components
tailwind configuration

Follow it strictly.

---

# STACK

Use the most modern stack possible:

Next.js 16  
React 19  
TailwindCSS  
Supabase

App router enabled.

---

# PROJECT STRUCTURE

Create a new Next.js app.

Use:

```
npx create-next-app@latest
```

Options:

TypeScript yes  
Tailwind yes  
App Router yes

---

# SUPABASE SETUP

Use the following environment variables:

SUPABASE_URL=https://ciguuzdxxbefuxegdnym.supabase.co

SUPABASE_PUBLISHABLE_KEY=sb_publishable_myz_XOToJ0Y6PVKS17dyiA_gQJYyQIO

Create file:

```
.env.local
```

Add variables there.

---

# INSTALL DEPENDENCIES

Install:

```
@supabase/supabase-js
docxtemplater
pizzip
zod
react-hook-form
lucide-react
```

---

# DATABASE SCHEMA

Create the following tables in Supabase.

```
create table templates (
 id uuid primary key default gen_random_uuid(),
 name text,
 slug text unique,
 category text,
 description text,
 template_file text,
 created_at timestamp default now()
);

create table template_variables (
 id uuid primary key default gen_random_uuid(),
 template_id uuid references templates(id),
 name text,
 label text,
 type text,
 required boolean default true
);

create table documents (
 id uuid primary key default gen_random_uuid(),
 user_id uuid,
 template_id uuid references templates(id),
 data jsonb,
 file_url text,
 created_at timestamp default now()
);
```

---

# SEEDS

Insert initial templates.

```
contrato_freelancer
contrato_prestacao_servicos
contrato_locacao
proposta_comercial
acordo_confidencialidade
```

Each template should have variables.

Example variables:

```
cliente_nome
cliente_documento
descricao_servico
valor
data
```

---

# AUTH

Use Supabase Auth.

Pages:

```
/login
/register
```

Fields:

email  
password

After login redirect to:

```
/dashboard
```

---

# DASHBOARD

Route:

```
/dashboard
```

Show:

recent documents  
available templates

Layout:

sidebar  
header  
content grid

---

# TEMPLATE LIBRARY

Route:

```
/templates
```

Show cards for each template.

Each card:

name  
description  
button "Gerar documento"

---

# GENERATION PAGE

Route:

```
/generate/[slug]
```

Load template.

Detect variables.

Generate form dynamically.

Use react-hook-form.

---

# DOCUMENT GENERATION

When user submits form:

Call API:

```
/api/generate
```

Use docxtemplater.

Process:

load template docx  
replace variables  
generate docx

Return file.

---

# DOCUMENT STORAGE

Save generated file to:

Supabase Storage.

Save record in:

documents table.

---

# DOCUMENT HISTORY

Route:

```
/documents
```

Show previously generated documents.

Allow download.

---

# DESIGN

Use Tailwind.

Follow tokens defined in DESIGN_SYSTEM.md.

Examples:

buttons radius 16px  
cards radius 24px  
shell container radius 36px  
accent color #2563eb

Typography:

Bricolage Grotesque for headings  
Montserrat for body

---

# RESULT

The result should be a fully working document generator app with:

authentication  
template library  
dynamic forms  
document generation  
downloadable files  
dashboard  
history
