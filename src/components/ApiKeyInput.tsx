'use client'

import { useState } from 'react'

interface Props {
  value: string
  onChange: (v: string) => void
}

export function ApiKeyInput({ value, onChange }: Props) {
  const [show, setShow] = useState(false)

  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 mb-1">
        API Key{' '}
        <span className="text-gray-400 font-normal">
          — held in memory only, never saved to disk
        </span>
      </label>
      <div className="relative">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 pr-20 text-sm font-mono text-gray-800 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          placeholder="Paste your API key here..."
          autoComplete="off"
          spellCheck={false}
        />
        <div className="absolute inset-y-0 right-0 flex items-center pr-2 gap-1">
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="rounded px-2 py-1 text-xs text-gray-500 hover:bg-gray-100"
          >
            {show ? 'Hide' : 'Show'}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="rounded px-2 py-1 text-xs text-gray-400 hover:bg-gray-100 hover:text-red-500"
              title="Clear key"
            >
              Clear
            </button>
          )}
        </div>
      </div>
      <p className="mt-1 text-xs text-gray-400">
        Your key is sent only to the AI provider you selected, and is cleared when you click Start Over.
      </p>
    </div>
  )
}
