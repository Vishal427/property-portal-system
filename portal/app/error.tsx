'use client'

import { useEffect } from 'react'

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-6 shadow-sm transition-opacity duration-300 ease-out" role="alert">
      <h1 className="text-xl font-semibold text-red-700">Something went wrong</h1>
      <p className="mt-2 text-sm text-red-600">Please try again or refresh the page.</p>
      <button className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white" onClick={reset}>
        Retry
      </button>
    </div>
  )
}
