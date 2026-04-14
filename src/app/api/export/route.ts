import { NextRequest, NextResponse } from 'next/server'
import { buildDocx } from '@/lib/docx/exporter'
import type { AgentId } from '@/lib/agents/types'

interface ExportRequest {
  outputs: Partial<Record<AgentId, string>>
  courseName?: string
}

export async function POST(request: NextRequest) {
  try {
    const body: ExportRequest = await request.json()
    const { outputs, courseName } = body

    if (!outputs || Object.keys(outputs).length === 0) {
      return NextResponse.json({ error: 'No outputs to export.' }, { status: 400 })
    }

    const buffer = await buildDocx(outputs, courseName)
    const responseBody = new Uint8Array(buffer)

    const date = new Date().toISOString().split('T')[0]
    const filename = `learning-design-report-${date}.docx`

    return new NextResponse(responseBody, {
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': responseBody.byteLength.toString(),
      },
    })
  } catch (err) {
    console.error('[export]', err)
    return NextResponse.json(
      { error: 'Failed to generate Word document.' },
      { status: 500 },
    )
  }
}
