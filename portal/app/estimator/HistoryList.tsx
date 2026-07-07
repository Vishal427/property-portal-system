'use client'

import type { EstimateResult } from './lib/api-estimator'

export type HistoryEntry = {
  id: string
  createdAt: string
  result: EstimateResult
}

interface HistoryListProps {
  history: HistoryEntry[]
  selectedIds: string[]
  onToggleSelected: (id: string) => void
}

export default function HistoryList({ history, selectedIds, onToggleSelected }: HistoryListProps) {
  if (history.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Estimate History</h2>
        <p className="mt-4 text-slate-600">No estimates yet. Submit the form to create history items.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-slate-900">Estimate History</h2>
      <div className="grid gap-4">
        {history.map((entry) => (
          <label
            key={entry.id}
            className="flex cursor-pointer flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-500"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-slate-900">Property estimate</p>
                <p className="mt-1 text-sm text-slate-500">{new Date(entry.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
                  ${entry.result.predicted_price.toLocaleString()}
                </span>
                <input
                  type="checkbox"
                  checked={selectedIds.includes(entry.id)}
                  onChange={() => onToggleSelected(entry.id)}
                  className="h-5 w-5 cursor-pointer rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
              </div>
            </div>
            <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
              <div>Square footage: {entry.result.input.square_footage}</div>
              <div>Bedrooms: {entry.result.input.bedrooms}</div>
              <div>Bathrooms: {entry.result.input.bathrooms}</div>
              <div>School rating: {entry.result.input.school_rating}</div>
            </div>
          </label>
        ))}
      </div>
    </div>
  )
}
