export type MarketStats = {
  averagePrice: number
  averagePricePerSqft: number
  countByBedrooms: Record<string, number>
  priceDistribution: Record<string, number>
}

export type HousingListing = {
  id: string
  address: string
  location: string
  price: number
  square_footage: number
  bedrooms: number
  bathrooms: number
  year_built: number
  lot_size: number
  distance_to_city_center: number
  school_rating: number
}

export type WhatIfRequest = {
  square_footage: number
  bedrooms: number
  bathrooms: number
  year_built: number
  lot_size: number
  distance_to_city_center: number
  school_rating: number
}

export type WhatIfResponse = {
  predicted_price: number
}

const BASE_URL = process.env.NEXT_PUBLIC_MARKET_SERVICE_URL ?? 'http://localhost:8002'

async function fetchJson<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, { ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) } })
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    throw new Error(body?.detail ?? `Market API request failed with status ${res.status}`)
  }
  return res.json() as Promise<T>
}

export async function fetchMarketStats(): Promise<MarketStats> {
  return fetchJson<MarketStats>(`${BASE_URL}/api/market/stats`)
}

export async function fetchFilteredListings(params: {
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  location?: string
}): Promise<HousingListing[]> {
  const query = new URLSearchParams()
  if (params.minPrice != null) query.set('minPrice', String(params.minPrice))
  if (params.maxPrice != null) query.set('maxPrice', String(params.maxPrice))
  if (params.bedrooms != null) query.set('bedrooms', String(params.bedrooms))
  if (params.location) query.set('location', params.location)
  return fetchJson<HousingListing[]>(`${BASE_URL}/api/market/filter?${query.toString()}`)
}

export async function submitWhatIf(payload: WhatIfRequest): Promise<WhatIfResponse> {
  return fetchJson<WhatIfResponse>(`${BASE_URL}/api/market/whatif`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function downloadExport(format: 'csv' | 'pdf'): void {
  const url = `${BASE_URL}/api/market/export?format=${format}`
  window.location.href = url
}
