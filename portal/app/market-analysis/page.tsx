'use client'

import { useState } from 'react'
import Dashboard from './Dashboard'
import Filters from './Filters'
import WhatIfTool from './WhatIfTool'
import ExportButtons from './ExportButtons'
import ListingsTable from './ListingsTable'
import { useMarketData } from './hooks/useMarketData'
import type { WhatIfResponse } from './lib/api-market'

export default function MarketAnalysisPage() {
  const { stats, listings, filters, isLoading, error, loadListings } = useMarketData()
  const [whatIfResult, setWhatIfResult] = useState<WhatIfResponse | null>(null)

  const handleFilterChange = (updatedFilters: { minPrice: number; maxPrice: number; bedrooms?: number; location?: string }) => {
    void loadListings(updatedFilters)
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.85fr]">
        <div className="space-y-6">
          {stats ? <Dashboard stats={stats} /> : <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">Loading stats…</div>}
          <WhatIfTool onResult={setWhatIfResult} />
          {whatIfResult && (
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-slate-900">What-If Result</h2>
              <p className="mt-4 text-slate-700">Predicted price: ${whatIfResult.predicted_price.toLocaleString()}</p>
            </div>
          )}
        </div>
        <Filters
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          bedrooms={filters.bedrooms}
          location={filters.location}
          listings={listings}
          onChange={handleFilterChange}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-slate-900">Market Listings</h1>
        <ExportButtons />
      </div>

      {error && <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700 shadow-sm">{error.message}</div>}
      {isLoading && <p className="text-slate-500">Loading filtered listings…</p>}
      <ListingsTable listings={listings} />
    </div>
  )
}
