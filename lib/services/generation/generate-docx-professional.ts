import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  BorderStyle,
  Table,
  TableRow,
  TableCell,
  WidthType,
} from 'docx'

const FONT = 'Calibri'
const FONT_HEADING = 'Calibri'
const ACCENT = '1E40AF' // blue-800
const DARK = '0F172A'
const MUTED = '64748B'
const BORDER_COLOR = 'E2E8F0'

function makeHeader(title: string, subtitle: string): Paragraph[] {
  return [
    new Paragraph({
      children: [
        new TextRun({
          text: title.toUpperCase(),
          bold: true,
          size: 32,
          font: FONT_HEADING,
          color: DARK,
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 120 },
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: subtitle,
          size: 18,
          font: FONT,
          color: MUTED,
          italics: true,
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 400 },
    }),
    new Paragraph({
      border: { bottom: { color: ACCENT, space: 1, style: BorderStyle.SINGLE, size: 12 } },
      spacing: { before: 0, after: 400 },
    }),
  ]
}

function makeSection(title: string): Paragraph {
  return new Paragraph({
    children: [
      new TextRun({
        text: title.toUpperCase(),
        bold: true,
        size: 18,
        font: FONT_HEADING,
        color: ACCENT,
        characterSpacing: 80,
      }),
    ],
    spacing: { before: 400, after: 160 },
    border: { bottom: { color: BORDER_COLOR, space: 1, style: BorderStyle.SINGLE, size: 4 } },
  })
}

function makeField(label: string, value: string): Paragraph[] {
  return [
    new Paragraph({
      children: [
        new TextRun({ text: `${label}: `, bold: true, size: 20, font: FONT, color: DARK }),
        new TextRun({ text: value || '___________________', size: 20, font: FONT, color: value ? DARK : MUTED }),
      ],
      spacing: { before: 160, after: 80 },
    }),
  ]
}

function makeSignatureTable(parties: { label: string; name: string }[]): Table {
  const cells = parties.map(
    (p) =>
      new TableCell({
        children: [
          new Paragraph({
            children: [new TextRun({ text: '', size: 20 })],
            spacing: { before: 600, after: 0 },
          }),
          new Paragraph({
            border: { top: { color: DARK, style: BorderStyle.SINGLE, size: 4, space: 0 } },
            children: [
              new TextRun({ text: p.name || p.label, bold: true, size: 18, font: FONT, color: DARK }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { before: 80, after: 40 },
          }),
          new Paragraph({
            children: [new TextRun({ text: p.label, size: 16, font: FONT, color: MUTED })],
            alignment: AlignmentType.CENTER,
          }),
        ],
        borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
        margins: { top: 200, bottom: 200, left: 300, right: 300 },
      })
  )

  return new Table({
    rows: [new TableRow({ children: cells })],
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
      right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
    },
  })
}

function makeDate(): Paragraph {
  const now = new Date()
  const dateStr = now.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })
  return new Paragraph({
    children: [
      new TextRun({ text: `Emitido em ${dateStr}`, size: 16, font: FONT, color: MUTED, italics: true }),
    ],
    alignment: AlignmentType.RIGHT,
    spacing: { before: 600, after: 200 },
  })
}

// ─── TEMPLATE BUILDERS ───────────────────────────────────────────────────────

function buildContratoFreelancer(data: Record<string, string>): Document {
  return new Document({
    sections: [{
      properties: { page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
      children: [
        ...makeHeader('Contrato de Serviços Freelancer', 'Formalização de prestação de serviços autônoma'),
        makeSection('1. Partes'),
        ...makeField('Contratante', data.cliente_nome),
        ...makeField('CPF/CNPJ', data.cliente_documento),
        makeSection('2. Objeto do Contrato'),
        new Paragraph({
          children: [new TextRun({ text: data.descricao_servico || '___________________', size: 20, font: FONT, color: DARK })],
          spacing: { before: 160, after: 160 },
        }),
        makeSection('3. Valor e Pagamento'),
        ...makeField('Valor total', data.valor),
        makeSection('4. Prazo'),
        ...makeField('Prazo de entrega', data.prazo || 'A combinar'),
        makeSection('5. Disposições Gerais'),
        new Paragraph({
          children: [new TextRun({
            text: 'As partes concordam que este contrato rege a prestação dos serviços descritos, com responsabilidade de entrega no prazo e pagamento conforme acordado. Eventuais alterações deverão ser formalizadas por escrito.',
            size: 20, font: FONT, color: DARK,
          })],
          spacing: { before: 160, after: 400 },
        }),
        makeDate(),
        makeSignatureTable([
          { label: 'Contratante', name: data.cliente_nome },
          { label: 'Prestador de Serviços', name: '' },
        ]),
      ],
    }],
  })
}

function buildContratoPrestacaoServicos(data: Record<string, string>): Document {
  return new Document({
    sections: [{
      properties: { page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
      children: [
        ...makeHeader('Contrato de Prestação de Serviços', 'Instrumento particular de contratação de serviços'),
        makeSection('1. Partes'),
        ...makeField('Contratante', data.contratante_nome),
        ...makeField('Contratado', data.contratado_nome),
        makeSection('2. Objeto'),
        new Paragraph({
          children: [new TextRun({ text: data.descricao_servico || '___________________', size: 20, font: FONT, color: DARK })],
          spacing: { before: 160, after: 160 },
        }),
        makeSection('3. Remuneração'),
        ...makeField('Valor', data.valor),
        makeSection('4. Vigência'),
        ...makeField('Vigência do contrato', data.vigencia || 'A combinar'),
        makeSection('5. Disposições Gerais'),
        new Paragraph({
          children: [new TextRun({
            text: 'Este contrato é firmado com base na boa-fé e estabelece obrigações mútuas entre as partes. O não cumprimento de qualquer cláusula ensejará as penalidades previstas em lei.',
            size: 20, font: FONT, color: DARK,
          })],
          spacing: { before: 160, after: 400 },
        }),
        makeDate(),
        makeSignatureTable([
          { label: 'Contratante', name: data.contratante_nome },
          { label: 'Contratado', name: data.contratado_nome },
        ]),
      ],
    }],
  })
}

function buildContratoLocacao(data: Record<string, string>): Document {
  return new Document({
    sections: [{
      properties: { page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
      children: [
        ...makeHeader('Contrato de Locação', 'Instrumento particular de locação de imóvel'),
        makeSection('1. Partes'),
        ...makeField('Locador', data.locador_nome),
        ...makeField('Locatário', data.locatario_nome),
        makeSection('2. Imóvel'),
        new Paragraph({
          children: [new TextRun({ text: data.endereco_imovel || '___________________', size: 20, font: FONT, color: DARK })],
          spacing: { before: 160, after: 160 },
        }),
        makeSection('3. Valor e Condições'),
        ...makeField('Valor do aluguel', data.valor_aluguel),
        ...makeField('Prazo da locação', data.prazo_locacao),
        makeSection('4. Obrigações das Partes'),
        new Paragraph({
          children: [new TextRun({
            text: 'O Locador se compromete a entregar o imóvel em condições habitáveis. O Locatário se compromete a pagar o aluguel na data acordada e conservar o imóvel em bom estado.',
            size: 20, font: FONT, color: DARK,
          })],
          spacing: { before: 160, after: 400 },
        }),
        makeDate(),
        makeSignatureTable([
          { label: 'Locador', name: data.locador_nome },
          { label: 'Locatário', name: data.locatario_nome },
        ]),
      ],
    }],
  })
}

function buildPropostaComercial(data: Record<string, string>): Document {
  return new Document({
    sections: [{
      properties: { page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
      children: [
        ...makeHeader('Proposta Comercial', 'Proposta formal de serviços'),
        makeSection('1. Destinatário'),
        ...makeField('Cliente', data.cliente_nome),
        makeSection('2. Escopo da Proposta'),
        new Paragraph({
          children: [new TextRun({ text: data.servico || '___________________', size: 20, font: FONT, color: DARK })],
          spacing: { before: 160, after: 160 },
        }),
        makeSection('3. Investimento'),
        ...makeField('Valor', data.valor),
        ...makeField('Validade da proposta', data.validade || 'Não informada'),
        makeSection('4. Próximos Passos'),
        new Paragraph({
          children: [new TextRun({
            text: 'Para aceitar esta proposta, favor assinar abaixo e retornar uma via. Após a aprovação, daremos início às atividades conforme planejamento acordado.',
            size: 20, font: FONT, color: DARK,
          })],
          spacing: { before: 160, after: 400 },
        }),
        makeDate(),
        makeSignatureTable([
          { label: 'Proponente', name: '' },
          { label: 'Cliente', name: data.cliente_nome },
        ]),
      ],
    }],
  })
}

function buildAcordoConfidencialidade(data: Record<string, string>): Document {
  return new Document({
    sections: [{
      properties: { page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
      children: [
        ...makeHeader('Acordo de Confidencialidade', 'Non-Disclosure Agreement (NDA)'),
        makeSection('1. Partes'),
        ...makeField('Parte 1', data.parte_um),
        ...makeField('Parte 2', data.parte_dois),
        makeSection('2. Objeto'),
        new Paragraph({
          children: [new TextRun({ text: data.objeto || '___________________', size: 20, font: FONT, color: DARK })],
          spacing: { before: 160, after: 160 },
        }),
        makeSection('3. Obrigações de Confidencialidade'),
        new Paragraph({
          children: [new TextRun({
            text: 'As partes concordam em manter sigilo absoluto sobre todas as informações, dados, documentos, materiais e estratégias compartilhados entre si no âmbito deste acordo, não podendo divulgá-los a terceiros sem autorização prévia por escrito.',
            size: 20, font: FONT, color: DARK,
          })],
          spacing: { before: 160, after: 160 },
        }),
        makeSection('4. Vigência'),
        ...makeField('Prazo', data.prazo || 'Indeterminado'),
        makeSection('5. Penalidades'),
        new Paragraph({
          children: [new TextRun({
            text: 'O descumprimento deste acordo sujeitará a parte infratora às sanções legais cabíveis, incluindo indenização por perdas e danos.',
            size: 20, font: FONT, color: DARK,
          })],
          spacing: { before: 160, after: 400 },
        }),
        makeDate(),
        makeSignatureTable([
          { label: 'Parte 1', name: data.parte_um },
          { label: 'Parte 2', name: data.parte_dois },
        ]),
      ],
    }],
  })
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────

const builders: Record<string, (data: Record<string, string>) => Document> = {
  contrato_freelancer: buildContratoFreelancer,
  contrato_prestacao_servicos: buildContratoPrestacaoServicos,
  contrato_locacao: buildContratoLocacao,
  proposta_comercial: buildPropostaComercial,
  acordo_confidencialidade: buildAcordoConfidencialidade,
}

export async function generateProfessionalDocx(
  slug: string,
  data: Record<string, string>
): Promise<Buffer> {
  const builder = builders[slug]
  if (!builder) throw new Error(`No builder for template: ${slug}`)
  const doc = builder(data)
  return Packer.toBuffer(doc)
}
