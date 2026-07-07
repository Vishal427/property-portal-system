'use client'

import { useMemo } from 'react'
import type { HousingListing } from './lib/api-market'

interface FiltersProps {
  minPrice: number
  maxPrice: number
  bedrooms?: number
  location?: string
  listings: HousingListing[]
  onChange: (filters: { minPrice: number; maxPrice: number; bedrooms?: number; location?: string }) => void
}

const uniqueLocations = (listings: HousingListing[]) => Array.from(new Set(listings.map((listing) => listing.location))).sort()

export default function Filters({ minPrice, maxPrice, bedrooms, location, listings, onChange }: FiltersProps) {
  const locations = useMemo(() => uniqueLocations(listings), [listings])

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">Filters</h2>
      <div className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Price range</label>
          <div className="mt-2 flex items-center gap-4">
            <input
              type="number"
              value={minPrice}
              onChange={(e) => onChange({ minPrice: Number(e.target.value), maxPrice, bedrooms, location })}
              className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
            <span className="text-sm text-slate-500">to</span>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => onChange({ minPrice, maxPrice: Number(e.target.value), bedrooms, location })}
              className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Bedrooms</label>
          <select
            value={bedrooms ?? ''}
            onChange={(e) => onChange({ minPrice, maxPrice, bedrooms: e.target.value ? Number(e.target.value) : undefined, location })}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          >
            <option value="">Any</option>
            {[1, 2, 3, 4, 5, 6].map((count) => (
              <option key={count} value={count}>
                {count} bedrooms
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Location</label>
          <select
            value={location ?? ''}
            onChange={(e) => onChange({ minPrice, maxPrice, bedrooms, location: e.target.value || undefined })}
            className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          >
            <option value="">All locations</option>
            {locations.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
