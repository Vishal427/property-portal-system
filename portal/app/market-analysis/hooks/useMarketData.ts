'use client'

import { useCallback, useEffect, useState } from 'react'
import { fetchFilteredListings, fetchMarketStats, MarketStats, HousingListing } from '../lib/api-market'

export function useMarketData() {
  const [stats, setStats] = useState<MarketStats | null>(null)
  const [listings, setListings] = useState<HousingListing[]>([])
  const [filters, setFilters] = useState({ minPrice: 0, maxPrice: 1000000, bedrooms: undefined as number | undefined, location: '' })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const loadStats = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await fetchMarketStats()
      setStats(data)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to load market stats'))
    } finally {
      setIsLoading(false)
    }
  }, [])

  const loadListings = useCallback(async (newFilters = filters) => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await fetchFilteredListings(newFilters)
      setListings(data)
      setFilters(newFilters)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to load listings'))
    } finally {
      setIsLoading(false)
    }
  }, [filters])

  useEffect(() => {
    void loadStats()
    void loadListings(filters)
  }, [loadStats])

  return { stats, listings, filters, isLoading, error, loadListings }
}
