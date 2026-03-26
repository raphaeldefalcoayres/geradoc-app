const PizZip = require('pizzip')
const fs = require('fs')
const path = require('path')

function createMinimalDocx(content) {
  const zip = new PizZip()

  // [Content_Types].xml
  zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`)

  // _rels/.rels
  zip.folder('_rels').file('.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`)

  // word/_rels/document.xml.rels
  zip.folder('word').folder('_rels').file('document.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
</Relationships>`)

  // word/document.xml - escape XML chars and wrap each line in paragraph
  const escapedContent = content
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

  const paragraphs = escapedContent.split('\n').map(line =>
    `<w:p><w:r><w:t xml:space="preserve">${line}</w:t></w:r></w:p>`
  ).join('\n    ')

  zip.folder('word').file('document.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${paragraphs}
    <w:sectPr/>
  </w:body>
</w:document>`)

  return zip.generate({ type: 'nodebuffer', compression: 'DEFLATE' })
}

const templates = [
  {
    filename: 'contrato_freelancer',
    content: `CONTRATO DE SERVIÇOS FREELANCER

CONTRATANTE: {cliente_nome}
DOCUMENTO: {cliente_documento}

OBJETO DO CONTRATO:
{descricao_servico}

VALOR: {valor}
PRAZO: {prazo}

Este contrato é celebrado entre as partes acima identificadas para a prestação de serviços freelancer nas condições estabelecidas.

As partes concordam com os termos e condições descritos neste contrato.

_________________________________
Assinatura do Contratante

_________________________________
Data: ____________________`
  },
  {
    filename: 'contrato_prestacao_servicos',
    content: `CONTRATO DE PRESTAÇÃO DE SERVIÇOS

CONTRATANTE: {contratante_nome}
CONTRATADO: {contratado_nome}

OBJETO: {descricao_servico}

VALOR: {valor}
VIGÊNCIA: {vigencia}

Este instrumento particular de contrato de prestação de serviços é celebrado entre as partes.

_________________________________
Assinatura Contratante

_________________________________
Assinatura Contratado`
  },
  {
    filename: 'contrato_locacao',
    content: `CONTRATO DE LOCAÇÃO

LOCADOR: {locador_nome}
LOCATÁRIO: {locatario_nome}

IMÓVEL: {endereco_imovel}

VALOR DO ALUGUEL: {valor_aluguel}
PRAZO DA LOCAÇÃO: {prazo_locacao}

O presente contrato tem por objeto a locação do imóvel descrito acima.

_________________________________
Assinatura Locador

_________________________________
Assinatura Locatário`
  },
  {
    filename: 'proposta_comercial',
    content: `PROPOSTA COMERCIAL

CLIENTE: {cliente_nome}

PROPOSTA:
{servico}

VALOR: {valor}
VALIDADE: {validade}

Esta proposta é válida por {validade} a partir da data de emissão.

Estamos à disposição para esclarecimentos.

_________________________________
Assinatura`
  },
  {
    filename: 'acordo_confidencialidade',
    content: `ACORDO DE CONFIDENCIALIDADE (NDA)

PARTE 1: {parte_um}
PARTE 2: {parte_dois}

OBJETO: {objeto}

PRAZO: {prazo}

As partes se comprometem a manter sigilo sobre todas as informações compartilhadas no âmbito deste acordo, pelo prazo estipulado acima.

_________________________________
Assinatura Parte 1

_________________________________
Assinatura Parte 2`
  }
]

const outputDir = path.join(__dirname, '../public/templates')
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true })
}

templates.forEach(({ filename, content }) => {
  const buffer = createMinimalDocx(content)
  fs.writeFileSync(path.join(outputDir, `${filename}.docx`), buffer)
  console.log(`Created: ${filename}.docx`)
})

console.log('All templates created successfully!')
