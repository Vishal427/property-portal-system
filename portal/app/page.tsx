export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-semibold text-slate-900">Property Portal System</h1>
      <p className="max-w-2xl text-lg text-slate-600">
        A unified portal hosting the Property Value Estimator and Property Market Analysis applications.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Estimator</h2>
          <p className="mt-2 text-slate-600">Enter property features to get price predictions from the ML model.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">Market Analysis</h2>
          <p className="mt-2 text-slate-600">Explore market trends, filters, and what-if scenarios for property data.</p>
        </div>
      </div>
    </div>
  )
}
