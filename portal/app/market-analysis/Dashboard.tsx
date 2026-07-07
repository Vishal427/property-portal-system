'use client'

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { MarketStats } from './lib/api-market'

interface DashboardProps {
  stats: MarketStats
}

export default function Dashboard({ stats }: DashboardProps) {
  const distributionData = Object.entries(stats.priceDistribution).map(([name, value]) => ({ name, value }))
  const bedroomData = Object.entries(stats.countByBedrooms).map(([bedrooms, count]) => ({ bedrooms, count }))

  return (
    <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">Market Dashboard</h2>
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Average Price</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">${stats.averagePrice.toLocaleString()}</p>
          <p className="mt-1 text-sm text-slate-600">Avg price per sqft: ${stats.averagePricePerSqft.toFixed(2)}</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Listings</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900">{Object.values(stats.countByBedrooms).reduce((a, b) => a + b, 0)}</p>
          <p className="mt-1 text-sm text-slate-600">Count by bedroom distribution</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-4">
          <h3 className="text-lg font-semibold text-slate-900">Price Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={distributionData} margin={{ top: 16, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#334155' }} />
                <YAxis tick={{ fill: '#334155' }} />
                <Tooltip />
                <Bar dataKey="value" fill="#4f46e5" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-4">
          <h3 className="text-lg font-semibold text-slate-900">Avg Price by Bedrooms</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bedroomData} margin={{ top: 16, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="bedrooms" tick={{ fill: '#334155' }} />
                <YAxis tick={{ fill: '#334155' }} />
                <Tooltip />
                <Bar dataKey="count" fill="#2563eb" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
