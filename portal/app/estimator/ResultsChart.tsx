'use client'

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { EstimateResult } from './lib/api-estimator'

interface ResultsChartProps {
  result: EstimateResult
}

export default function ResultsChart({ result }: ResultsChartProps) {
  const rows = [
    { label: 'Square Footage', value: result.input.square_footage },
    { label: 'Bedrooms', value: result.input.bedrooms },
    { label: 'Bathrooms', value: result.input.bathrooms },
    { label: 'Year Built', value: result.input.year_built },
    { label: 'Lot Size', value: result.input.lot_size },
    { label: 'Distance to City Center', value: result.input.distance_to_city_center },
    { label: 'School Rating', value: result.input.school_rating },
    { label: 'Predicted Price', value: result.predicted_price },
  ]

  const chartData = [{ name: 'Predicted Price', value: result.predicted_price }]

  return (
    <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">Prediction Details</h2>

      <div className="grid gap-4 md:grid-cols-[1fr_280px]">
        <div>
          <table className="w-full border-collapse text-sm">
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-t border-slate-200">
                  <th className="py-3 text-left font-medium text-slate-700">{row.label}</th>
                  <td className="py-3 text-right text-slate-900">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="h-64 rounded-3xl border border-slate-200 bg-slate-50 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 16, right: 12, left: 0, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fill: '#334155' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#334155' }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, 'Price']} />
              <Bar dataKey="value" fill="#4f46e5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
