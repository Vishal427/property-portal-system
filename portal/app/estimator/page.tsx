'use client'

import { useMemo, useState } from 'react'
import EstimatorForm from './EstimatorForm'
import HistoryList, { HistoryEntry } from './HistoryList'
import ResultsChart from './ResultsChart'
import CompareView from './CompareView'
import { useEstimator } from './hooks/useEstimator'
import type { EstimateResult, HouseFeatures } from './lib/api-estimator'

export default function EstimatorPage() {
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const { error, isLoading, estimate } = useEstimator()

  const handleEstimate = async (values: HouseFeatures) => {
    const result = await estimate([values])
    const entry: HistoryEntry = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      result: result[0],
    }
    setHistory((current) => [entry, ...current])
  }

  const handleToggleSelected = (id: string) => {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((selectedId) => selectedId !== id) : [...current, id],
    )
  }

  const selectedItems = useMemo(
    () => history.filter((entry) => selectedIds.includes(entry.id)).map((entry) => entry.result),
    [history, selectedIds],
  )

  return (
    <div className="space-y-8">
      <EstimatorForm onSubmit={handleEstimate} />

      {error && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700 shadow-sm">
          <p>{error.message}</p>
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.85fr]">
        <div className="space-y-6">
          <HistoryList history={history} selectedIds={selectedIds} onToggleSelected={handleToggleSelected} />
          <CompareView selected={selectedItems} />
        </div>

        <div className="space-y-6">
          {history[0] ? (
            <ResultsChart result={history[0].result} />
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-slate-900">Latest Estimate</h2>
              <p className="mt-4 text-slate-600">Submit a property to view its estimated price and details.</p>
            </div>
          )}
        </div>
      </div>

      {isLoading && <p className="text-slate-500">Loading estimate…</p>}
    </div>
  )
}
