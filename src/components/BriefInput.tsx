'use client'

import { useState, useRef } from 'react'

interface Props {
  briefText: string
  onBriefChange: (text: string) => void
  disabled?: boolean
}

export function BriefInput({ briefText, onBriefChange, disabled }: Props) {
  const [mode, setMode] = useState<'text' | 'file'>('text')
  const [fileName, setFileName] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [fileError, setFileError] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    setFileError(null)
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch('/api/parse-document', { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Failed to read file.')
      onBriefChange(data.text)
      setFileName(file.name)
    } catch (err) {
      setFileError(err instanceof Error ? err.message : 'Failed to read file.')
    } finally {
      setUploading(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  return (
    <div className="space-y-3">
      {/* Toggle */}
      <div className="flex rounded-lg border border-gray-200 bg-gray-50 p-1 w-fit">
        {(['text', 'file'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => { setMode(m); onBriefChange(''); setFileName(null); setFileError(null) }}
            className={`rounded-md px-4 py-1.5 text-sm font-medium transition-all ${
              mode === m
                ? 'bg-white text-brand-700 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            disabled={disabled}
          >
            {m === 'text' ? 'Paste text' : 'Upload Word doc'}
          </button>
        ))}
      </div>

      {mode === 'text' ? (
        <textarea
          value={briefText}
          onChange={(e) => onBriefChange(e.target.value)}
          disabled={disabled}
          rows={10}
          className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 disabled:bg-gray-50 disabled:text-gray-400 resize-y"
          placeholder="Paste the course brief, email, or any description here. The more detail you provide, the better the results."
          spellCheck={false}
        />
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center hover:border-brand-400 hover:bg-brand-50 transition-colors cursor-pointer"
          onClick={() => fileRef.current?.click()}
        >
          <input
            ref={fileRef}
            type="file"
            accept=".docx"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleFile(file)
            }}
          />
          {uploading ? (
            <p className="text-sm text-brand-600 font-medium">Reading document...</p>
          ) : fileName ? (
            <div>
              <p className="text-sm font-semibold text-green-700">{fileName}</p>
              <p className="text-xs text-gray-400 mt-1">
                {briefText.length.toLocaleString()} characters extracted.{' '}
                <button
                  type="button"
                  className="text-brand-600 underline"
                  onClick={(e) => { e.stopPropagation(); onBriefChange(''); setFileName(null); if (fileRef.current) fileRef.current.value = '' }}
                >
                  Remove
                </button>
              </p>
            </div>
          ) : (
            <div>
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-brand-600">Click to browse</span> or drag and drop
              </p>
              <p className="text-xs text-gray-400 mt-1">Word documents (.docx) up to 5 MB</p>
            </div>
          )}
          {fileError && (
            <p className="mt-2 text-xs text-red-600 font-medium">{fileError}</p>
          )}
        </div>
      )}
    </div>
  )
}
