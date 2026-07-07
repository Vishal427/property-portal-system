'use client'

import { useState, useCallback } from 'react'
import { estimateProperty, EstimateResult, HouseFeatures } from '../lib/api-estimator'

export function useEstimator() {
  const [data, setData] = useState<EstimateResult[] | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const estimate = useCallback(async (houses: HouseFeatures[]) => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await estimateProperty(houses)
      setData(result)
      return result
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'))
      setData(null)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  return { data, error, isLoading, estimate }
}
