import { NextRequest, NextResponse } from 'next/server'
import { parseDocx } from '@/lib/docx/parser'

const MAX_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file')

    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: 'File is too large. Maximum size is 5 MB.' },
        { status: 413 },
      )
    }

    const ext = file.name.split('.').pop()?.toLowerCase()
    if (ext !== 'docx') {
      return NextResponse.json(
        { error: 'Only .docx files are supported.' },
        { status: 400 },
      )
    }

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const text = await parseDocx(buffer)

    if (!text.trim()) {
      return NextResponse.json(
        { error: 'The document appears to be empty or could not be read.' },
        { status: 422 },
      )
    }

    return NextResponse.json({ text })
  } catch (err) {
    console.error('[parse-document]', err)
    return NextResponse.json(
      { error: 'Failed to parse document. Please check the file and try again.' },
      { status: 500 },
    )
  }
}
