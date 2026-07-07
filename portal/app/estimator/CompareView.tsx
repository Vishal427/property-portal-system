'use client'

import type { EstimateResult } from './lib/api-estimator'

interface CompareViewProps {
  selected: EstimateResult[]
}

const featureLabels = [
  { key: 'square_footage', label: 'Square Footage' },
  { key: 'bedrooms', label: 'Bedrooms' },
  { key: 'bathrooms', label: 'Bathrooms' },
  { key: 'year_built', label: 'Year Built' },
  { key: 'lot_size', label: 'Lot Size' },
  { key: 'distance_to_city_center', label: 'Distance to City Center' },
  { key: 'school_rating', label: 'School Rating' },
]

export default function CompareView({ selected }: CompareViewProps) {
  if (selected.length < 2) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-900">Compare Properties</h2>
        <p className="mt-4 text-slate-600">Select at least two estimates to compare.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">Comparison</h2>
      <table className="mt-4 w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left text-slate-700">
            <th className="pb-3 pr-6">Feature</th>
            {selected.map((item, index) => (
              <th key={index} className="pb-3 pr-6 text-right font-semibold text-slate-900">
                Property {index + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {featureLabels.map((feature) => (
            <tr key={feature.key} className="border-t border-slate-200">
              <th className="py-3 pr-6 font-medium text-slate-700">{feature.label}</th>
              {selected.map((item, index) => (
                <td key={index} className="py-3 pr-6 text-right text-slate-900">
                  {item.input[feature.key as keyof typeof item.input]}
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t border-slate-200 bg-slate-50">
            <th className="py-3 pr-6 font-medium text-slate-700">Predicted Price</th>
            {selected.map((item, index) => (
              <td key={index} className="py-3 pr-6 text-right font-semibold text-slate-900">
                ${item.predicted_price.toLocaleString()}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}
