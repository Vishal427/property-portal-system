export type HouseFeatures = {
  square_footage: number
  bedrooms: number
  bathrooms: number
  year_built: number
  lot_size: number
  distance_to_city_center: number
  school_rating: number
}

export type EstimateResult = {
  predicted_price: number
  input: HouseFeatures
}

export class EstimatorError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.status = status
    this.name = 'EstimatorError'
  }
}

const BASE_URL = process.env.NEXT_PUBLIC_ESTIMATOR_SERVICE_URL ?? 'http://localhost:8001'

export async function estimateProperty(input: HouseFeatures[]): Promise<EstimateResult[]> {
  const response = await fetch(`${BASE_URL}/estimate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ houses: input }),
  })

  if (!response.ok) {
    const body = await response.json().catch(() => null)
    const message = body?.detail ?? 'Estimator service returned an error'
    throw new EstimatorError(message, response.status)
  }

  const data = await response.json()
  return data as EstimateResult[]
}
