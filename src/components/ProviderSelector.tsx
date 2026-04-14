'use client'

import type { ProviderName } from '@/lib/llm/types'
import { DEFAULT_MODELS, PROVIDER_LABELS } from '@/lib/llm/types'

const PROVIDERS: ProviderName[] = ['anthropic', 'openai', 'gemini', 'xai']

const PROVIDER_COLORS: Record<ProviderName, string> = {
  anthropic: 'border-orange-300 bg-orange-50 hover:bg-orange-100',
  openai:    'border-green-300 bg-green-50 hover:bg-green-100',
  gemini:    'border-blue-300 bg-blue-50 hover:bg-blue-100',
  xai:       'border-gray-300 bg-gray-50 hover:bg-gray-100',
}

const PROVIDER_SELECTED: Record<ProviderName, string> = {
  anthropic: 'border-orange-500 bg-orange-100 ring-2 ring-orange-400',
  openai:    'border-green-500 bg-green-100 ring-2 ring-green-400',
  gemini:    'border-blue-500 bg-blue-100 ring-2 ring-blue-400',
  xai:       'border-gray-700 bg-gray-200 ring-2 ring-gray-500',
}

interface Props {
  selected: ProviderName | null
  model: string
  onProviderChange: (p: ProviderName) => void
  onModelChange: (m: string) => void
}

export function ProviderSelector({ selected, model, onProviderChange, onModelChange }: Props) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {PROVIDERS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => {
              onProviderChange(p)
              if (!model || Object.values(DEFAULT_MODELS).includes(model)) {
                onModelChange(DEFAULT_MODELS[p])
              }
            }}
            className={`rounded-xl border-2 px-3 py-3 text-sm font-semibold transition-all
              ${selected === p ? PROVIDER_SELECTED[p] : PROVIDER_COLORS[p]}`}
          >
            {PROVIDER_LABELS[p]}
          </button>
        ))}
      </div>

      {selected && (
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Model name <span className="text-gray-400">(edit if needed)</span>
          </label>
          <input
            type="text"
            value={model}
            onChange={(e) => onModelChange(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-mono text-gray-800 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            placeholder="e.g. gpt-4o"
            spellCheck={false}
          />
        </div>
      )}
    </div>
  )
}
