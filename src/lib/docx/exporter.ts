import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
} from 'docx'
import type { AgentId } from '../agents/types'
import { agentRegistry, AGENT_ORDER } from '../agents'

type AgentOutputs = Partial<Record<AgentId, string>>

// Detect if a line looks like a section heading:
// ALL CAPS line, or a short line ending with no sentence punctuation
function isHeading(line: string): boolean {
  const trimmed = line.trim()
  if (!trimmed) return false
  // Numbered headings like "1. COURSE OVERVIEW" or "2. MODULE STRUCTURE"
  if (/^\d+\.\s+[A-Z\s&\/]+$/.test(trimmed)) return true
  // All-caps line (min 4 chars, no lowercase)
  if (trimmed.length >= 4 && trimmed === trimmed.toUpperCase() && /[A-Z]/.test(trimmed)) return true
  return false
}

// Detect pipe-separated table rows
function isTableRow(line: string): boolean {
  return line.includes('|') && line.trim().startsWith('|') || line.split('|').length >= 3
}

function parseTable(lines: string[]): Table {
  const rows = lines
    .filter((l) => l.trim() && !/^[-|]+$/.test(l.trim())) // skip separator rows
    .map((line) => {
      const cells = line
        .split('|')
        .map((c) => c.trim())
        .filter((c, i, arr) => !(i === 0 && c === '') && !(i === arr.length - 1 && c === ''))

      return new TableRow({
        children: cells.map(
          (cellText) =>
            new TableCell({
              children: [new Paragraph({ children: [new TextRun({ text: cellText, size: 20 })] })],
              width: { size: Math.floor(9000 / cells.length), type: WidthType.DXA },
              borders: {
                top:    { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' },
                bottom: { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' },
                left:   { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' },
                right:  { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' },
              },
            }),
        ),
      })
    })

  return new Table({ rows, width: { size: 9000, type: WidthType.DXA } })
}

function textToDocxChildren(text: string): (Paragraph | Table)[] {
  const children: (Paragraph | Table)[] = []
  const lines = text.split('\n')
  let tableBuffer: string[] = []

  const flushTable = () => {
    if (tableBuffer.length > 0) {
      children.push(parseTable(tableBuffer))
      children.push(new Paragraph({ text: '' }))
      tableBuffer = []
    }
  }

  for (const line of lines) {
    const trimmed = line.trim()

    if (isTableRow(trimmed)) {
      tableBuffer.push(trimmed)
      continue
    }

    flushTable()

    if (!trimmed) {
      children.push(new Paragraph({ text: '' }))
      continue
    }

    if (isHeading(trimmed)) {
      children.push(
        new Paragraph({
          text: trimmed,
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 240, after: 120 },
        }),
      )
      continue
    }

    // Bullet list items
    if (/^[-•*]\s+/.test(trimmed)) {
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          children: [new TextRun({ text: trimmed.replace(/^[-•*]\s+/, ''), size: 22 })],
        }),
      )
      continue
    }

    // Numbered list items
    if (/^\d+\.\s+/.test(trimmed) && !isHeading(trimmed)) {
      children.push(
        new Paragraph({
          numbering: { reference: 'default-numbering', level: 0 },
          children: [new TextRun({ text: trimmed.replace(/^\d+\.\s+/, ''), size: 22 })],
        }),
      )
      continue
    }

    // Normal paragraph
    children.push(
      new Paragraph({
        children: [new TextRun({ text: trimmed, size: 22 })],
        spacing: { after: 100 },
      }),
    )
  }

  flushTable()
  return children
}

export async function buildDocx(
  outputs: AgentOutputs,
  courseName?: string,
): Promise<Buffer> {
  const today = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const sections: (Paragraph | Table)[] = [
    // Title
    new Paragraph({
      text: 'Learning Design Report',
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
    }),
    ...(courseName
      ? [
          new Paragraph({
            children: [new TextRun({ text: courseName, size: 28, bold: true })],
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
          }),
        ]
      : []),
    new Paragraph({
      children: [new TextRun({ text: `Generated: ${today}`, size: 20, color: '666666' })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
    }),
    new Paragraph({
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: '444CE7' } },
      spacing: { after: 400 },
      text: '',
    }),
  ]

  // One section per agent in defined order
  for (const agentId of AGENT_ORDER) {
    const output = outputs[agentId]
    if (!output) continue

    const agent = agentRegistry[agentId]

    sections.push(
      new Paragraph({
        text: agent.label,
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 480, after: 200 },
        pageBreakBefore: sections.length > 5,
      }),
      new Paragraph({
        children: [new TextRun({ text: agent.description, size: 20, italics: true, color: '444444' })],
        spacing: { after: 240 },
      }),
      ...textToDocxChildren(output),
    )
  }

  const doc = new Document({
    numbering: {
      config: [
        {
          reference: 'default-numbering',
          levels: [
            {
              level: 0,
              format: 'decimal',
              text: '%1.',
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 360, hanging: 360 } } },
            },
          ],
        },
      ],
    },
    sections: [{ children: sections }],
  })

  return Packer.toBuffer(doc)
}
