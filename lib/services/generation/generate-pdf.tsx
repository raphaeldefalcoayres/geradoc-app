import React from 'react'
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  renderToBuffer,
} from '@react-pdf/renderer'
import type { DocumentProps } from '@react-pdf/renderer'

// ─── STYLES ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    backgroundColor: '#ffffff',
    paddingTop: 60,
    paddingBottom: 80,
    paddingLeft: 60,
    paddingRight: 60,
  },
  // Header
  headerBar: {
    backgroundColor: '#0f172a',
    marginLeft: -60,
    marginRight: -60,
    marginTop: -60,
    paddingTop: 36,
    paddingBottom: 28,
    paddingLeft: 60,
    paddingRight: 60,
    marginBottom: 36,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Helvetica-Bold',
    color: '#ffffff',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  headerSubtitle: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
    fontFamily: 'Helvetica-Oblique',
  },
  // Section
  sectionLabel: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#2563eb',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginTop: 24,
    marginBottom: 6,
    paddingBottom: 6,
    borderBottom: '1pt solid #e2e8f0',
  },
  // Field
  fieldRow: {
    flexDirection: 'row',
    marginBottom: 6,
    marginTop: 4,
  },
  fieldLabel: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: '#0f172a',
    width: 140,
    flexShrink: 0,
  },
  fieldValue: {
    fontSize: 9,
    fontFamily: 'Helvetica',
    color: '#334155',
    flex: 1,
  },
  // Body text
  bodyText: {
    fontSize: 9,
    fontFamily: 'Helvetica',
    color: '#334155',
    lineHeight: 1.7,
    marginTop: 6,
    marginBottom: 6,
  },
  // Date
  dateText: {
    fontSize: 8,
    fontFamily: 'Helvetica-Oblique',
    color: '#94a3b8',
    textAlign: 'right',
    marginTop: 32,
    marginBottom: 8,
  },
  // Signature
  signatureRow: {
    flexDirection: 'row',
    marginTop: 40,
    gap: 40,
  },
  signatureBlock: {
    flex: 1,
    alignItems: 'center',
  },
  signatureLine: {
    borderTop: '1pt solid #0f172a',
    width: '100%',
    marginBottom: 6,
  },
  signatureName: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#0f172a',
    textAlign: 'center',
  },
  signatureRole: {
    fontSize: 7,
    fontFamily: 'Helvetica',
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 2,
  },
  // Footer
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 60,
    right: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTop: '0.5pt solid #e2e8f0',
    paddingTop: 8,
  },
  footerText: {
    fontSize: 7,
    color: '#cbd5e1',
    fontFamily: 'Helvetica',
  },
})

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function DocHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={styles.headerBar}>
      <Text style={styles.headerTitle}>{title}</Text>
      <Text style={styles.headerSubtitle}>{subtitle}</Text>
    </View>
  )
}

function Section({ title }: { title: string }) {
  return <Text style={styles.sectionLabel}>{title}</Text>
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.fieldRow}>
      <Text style={styles.fieldLabel}>{label}:</Text>
      <Text style={styles.fieldValue}>{value || '___________________'}</Text>
    </View>
  )
}

function BodyText({ children }: { children: string }) {
  return <Text style={styles.bodyText}>{children}</Text>
}

function Signatures({ parties }: { parties: { label: string; name: string }[] }) {
  const dateStr = new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })
  return (
    <>
      <Text style={styles.dateText}>Emitido em {dateStr}</Text>
      <View style={styles.signatureRow}>
        {parties.map((p, i) => (
          <View key={i} style={styles.signatureBlock}>
            <View style={styles.signatureLine} />
            <Text style={styles.signatureName}>{p.name || p.label}</Text>
            <Text style={styles.signatureRole}>{p.label}</Text>
          </View>
        ))}
      </View>
    </>
  )
}

function DocFooter({ slug }: { slug: string }) {
  return (
    <View style={styles.footer} fixed>
      <Text style={styles.footerText}>Gerado via Geradoc · {slug}</Text>
      <Text style={styles.footerText} render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`} />
    </View>
  )
}

// ─── TEMPLATE DOCUMENTS ──────────────────────────────────────────────────────

function ContratoFreelancerPDF({ data }: { data: Record<string, string> }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <DocHeader title="Contrato de Serviços Freelancer" subtitle="Formalização de prestação de serviços autônoma" />
        <Section title="1. Partes" />
        <Field label="Contratante" value={data.cliente_nome} />
        <Field label="CPF/CNPJ" value={data.cliente_documento} />
        <Section title="2. Objeto do Contrato" />
        <BodyText>{data.descricao_servico || '___________________'}</BodyText>
        <Section title="3. Valor e Pagamento" />
        <Field label="Valor total" value={data.valor} />
        <Section title="4. Prazo" />
        <Field label="Prazo de entrega" value={data.prazo || 'A combinar'} />
        <Section title="5. Disposições Gerais" />
        <BodyText>As partes concordam que este contrato rege a prestação dos serviços descritos, com responsabilidade de entrega no prazo e pagamento conforme acordado. Eventuais alterações deverão ser formalizadas por escrito.</BodyText>
        <Signatures parties={[{ label: 'Contratante', name: data.cliente_nome }, { label: 'Prestador de Serviços', name: '' }]} />
        <DocFooter slug="contrato_freelancer" />
      </Page>
    </Document>
  )
}

function ContratoPrestacaoServicosPDF({ data }: { data: Record<string, string> }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <DocHeader title="Contrato de Prestação de Serviços" subtitle="Instrumento particular de contratação de serviços" />
        <Section title="1. Partes" />
        <Field label="Contratante" value={data.contratante_nome} />
        <Field label="Contratado" value={data.contratado_nome} />
        <Section title="2. Objeto" />
        <BodyText>{data.descricao_servico || '___________________'}</BodyText>
        <Section title="3. Remuneração" />
        <Field label="Valor" value={data.valor} />
        <Section title="4. Vigência" />
        <Field label="Vigência" value={data.vigencia || 'A combinar'} />
        <Section title="5. Disposições Gerais" />
        <BodyText>Este contrato é firmado com base na boa-fé e estabelece obrigações mútuas entre as partes. O não cumprimento de qualquer cláusula ensejará as penalidades previstas em lei.</BodyText>
        <Signatures parties={[{ label: 'Contratante', name: data.contratante_nome }, { label: 'Contratado', name: data.contratado_nome }]} />
        <DocFooter slug="contrato_prestacao_servicos" />
      </Page>
    </Document>
  )
}

function ContratoLocacaoPDF({ data }: { data: Record<string, string> }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <DocHeader title="Contrato de Locação" subtitle="Instrumento particular de locação de imóvel" />
        <Section title="1. Partes" />
        <Field label="Locador" value={data.locador_nome} />
        <Field label="Locatário" value={data.locatario_nome} />
        <Section title="2. Imóvel" />
        <BodyText>{data.endereco_imovel || '___________________'}</BodyText>
        <Section title="3. Valor e Condições" />
        <Field label="Valor do aluguel" value={data.valor_aluguel} />
        <Field label="Prazo da locação" value={data.prazo_locacao} />
        <Section title="4. Obrigações das Partes" />
        <BodyText>O Locador se compromete a entregar o imóvel em condições habitáveis. O Locatário se compromete a pagar o aluguel na data acordada e conservar o imóvel em bom estado.</BodyText>
        <Signatures parties={[{ label: 'Locador', name: data.locador_nome }, { label: 'Locatário', name: data.locatario_nome }]} />
        <DocFooter slug="contrato_locacao" />
      </Page>
    </Document>
  )
}

function PropostaComercialPDF({ data }: { data: Record<string, string> }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <DocHeader title="Proposta Comercial" subtitle="Proposta formal de serviços" />
        <Section title="1. Destinatário" />
        <Field label="Cliente" value={data.cliente_nome} />
        <Section title="2. Escopo da Proposta" />
        <BodyText>{data.servico || '___________________'}</BodyText>
        <Section title="3. Investimento" />
        <Field label="Valor" value={data.valor} />
        <Field label="Validade" value={data.validade || 'Não informada'} />
        <Section title="4. Próximos Passos" />
        <BodyText>Para aceitar esta proposta, favor assinar abaixo e retornar uma via. Após a aprovação, daremos início às atividades conforme planejamento acordado.</BodyText>
        <Signatures parties={[{ label: 'Proponente', name: '' }, { label: 'Cliente', name: data.cliente_nome }]} />
        <DocFooter slug="proposta_comercial" />
      </Page>
    </Document>
  )
}

function AcordoConfidencialidadePDF({ data }: { data: Record<string, string> }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <DocHeader title="Acordo de Confidencialidade" subtitle="Non-Disclosure Agreement (NDA)" />
        <Section title="1. Partes" />
        <Field label="Parte 1" value={data.parte_um} />
        <Field label="Parte 2" value={data.parte_dois} />
        <Section title="2. Objeto" />
        <BodyText>{data.objeto || '___________________'}</BodyText>
        <Section title="3. Obrigações" />
        <BodyText>As partes concordam em manter sigilo absoluto sobre todas as informações, dados, documentos, materiais e estratégias compartilhados entre si no âmbito deste acordo, não podendo divulgá-los a terceiros sem autorização prévia por escrito.</BodyText>
        <Section title="4. Vigência" />
        <Field label="Prazo" value={data.prazo || 'Indeterminado'} />
        <Section title="5. Penalidades" />
        <BodyText>O descumprimento deste acordo sujeitará a parte infratora às sanções legais cabíveis, incluindo indenização por perdas e danos.</BodyText>
        <Signatures parties={[{ label: 'Parte 1', name: data.parte_um }, { label: 'Parte 2', name: data.parte_dois }]} />
        <DocFooter slug="acordo_confidencialidade" />
      </Page>
    </Document>
  )
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────

const pdfBuilders: Record<string, (data: Record<string, string>) => React.ReactElement<DocumentProps>> = {
  contrato_freelancer: (d) => <ContratoFreelancerPDF data={d} />,
  contrato_prestacao_servicos: (d) => <ContratoPrestacaoServicosPDF data={d} />,
  contrato_locacao: (d) => <ContratoLocacaoPDF data={d} />,
  proposta_comercial: (d) => <PropostaComercialPDF data={d} />,
  acordo_confidencialidade: (d) => <AcordoConfidencialidadePDF data={d} />,
}

export async function generatePdf(
  slug: string,
  data: Record<string, string>
): Promise<Buffer> {
  const builder = pdfBuilders[slug]
  if (!builder) throw new Error(`No PDF builder for template: ${slug}`)
  const element = builder(data)
  return renderToBuffer(element) as Promise<Buffer>
}
