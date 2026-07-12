'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchFilteredListings, fetchMarketStats, MarketStats, HousingListing } from '../lib/api-market'

type MarketFilters = {
  minPrice: number
  maxPrice: number
  bedrooms?: number
  location?: string
}

export function useMarketData() {
  const [stats, setStats] = useState<MarketStats | null>(null)
  const [listings, setListings] = useState<HousingListing[]>([])
  const [filters, setFilters] = useState<MarketFilters>({ minPrice: 0, maxPrice: 1000000, bedrooms: undefined, location: '' })
  const filtersRef = useRef<MarketFilters>(filters)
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

  const loadListings = useCallback(async (newFilters: MarketFilters = filtersRef.current) => {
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
  }, [])

  useEffect(() => {
    filtersRef.current = filters
  }, [filters])

  useEffect(() => {
    void loadStats()
    void loadListings(filters)
  }, [loadStats])

  return { stats, listings, filters, isLoading, error, loadListings }
}
