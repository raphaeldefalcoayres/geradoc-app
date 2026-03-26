import PizZip from 'pizzip'
import Docxtemplater from 'docxtemplater'
import * as fs from 'fs'
import * as path from 'path'

export async function generateDocx(
  templateFile: string,
  data: Record<string, string>
): Promise<Buffer> {
  const templatePath = path.join(process.cwd(), 'public', templateFile)
  const content = fs.readFileSync(templatePath, 'binary')
  const zip = new PizZip(content)

  const doc = new Docxtemplater(zip, {
    paragraphLoop: true,
    linebreaks: true,
  })

  doc.render(data)

  const buf = doc.getZip().generate({
    type: 'nodebuffer',
    compression: 'DEFLATE',
  }) as Buffer

  return buf
}
