'use client'

import { useEffect } from 'react'

export default function EstimatorError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="rounded-3xl border border-red-200 bg-red-50 p-6">
      <h1 className="text-xl font-semibold text-red-700">Estimator Error</h1>
      <p className="mt-2 text-sm text-red-600">Unable to load estimator content.</p>
      <button className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700" onClick={reset}>
        Retry
      </button>
    </div>
  )
}
