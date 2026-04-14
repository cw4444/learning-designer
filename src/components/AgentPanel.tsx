'use client'

import { useEffect, useRef, useState } from 'react'

type Status = 'idle' | 'running' | 'done' | 'error'

interface Props {
  text: string
  status: Status
  error?: string
}

export function AgentPanel({ text, status, error }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState(false)

  // Auto-scroll while streaming
  useEffect(() => {
    if (status === 'running') {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [text, status])

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  if (status === 'idle') {
    return (
      <div className="flex items-center justify-center h-48 text-gray-400 text-sm">
        Waiting to run...
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-700">
        <p className="font-semibold mb-1">Something went wrong</p>
        <p>{error ?? 'An unexpected error occurred.'}</p>
      </div>
    )
  }

  return (
    <div className="relative">
      {text && (
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 z-10 rounded-md border border-gray-200 bg-white px-2 py-1 text-xs text-gray-500 shadow-sm hover:bg-gray-50 transition-colors"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      )}

      <div className="rounded-lg bg-gray-50 border border-gray-100 p-4 min-h-48 max-h-[60vh] overflow-y-auto">
        {status === 'running' && !text && (
          <div className="flex gap-1 items-center text-brand-500">
            <span className="animate-pulse text-sm font-medium">Generating</span>
            <span className="animate-bounce delay-75">.</span>
            <span className="animate-bounce delay-150">.</span>
            <span className="animate-bounce delay-300">.</span>
          </div>
        )}

        {text && (
          <pre className="whitespace-pre-wrap font-sans text-sm text-gray-800 leading-relaxed">
            {text}
            {status === 'running' && (
              <span className="inline-block w-2 h-4 bg-brand-500 animate-pulse ml-0.5 align-text-bottom" />
            )}
          </pre>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  )
}
