'use client'

import { useForm } from 'react-hook-form'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import type { WhatIfRequest, WhatIfResponse } from './lib/api-market'
import { submitWhatIf } from './lib/api-market'

interface WhatIfToolProps {
  onResult: (result: WhatIfResponse) => void
}

export default function WhatIfTool({ onResult }: WhatIfToolProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<WhatIfRequest>({
    defaultValues: {
      square_footage: 1500,
      bedrooms: 3,
      bathrooms: 2,
      year_built: 2000,
      lot_size: 5000,
      distance_to_city_center: 5,
      school_rating: 7,
    },
  })

  const onSubmit = async (values: WhatIfRequest) => {
    const result = await submitWhatIf(values)
    onResult(result)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">What-If Tool</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Input
          id="whatif_square_footage"
          label="Square Footage"
          type="number"
          {...register('square_footage', { valueAsNumber: true, required: 'Square footage is required', min: { value: 100, message: 'Must be at least 100' }, max: { value: 20000, message: 'Must be at most 20000' } })}
          error={errors.square_footage?.message?.toString()}
        />

        <Input
          id="whatif_bedrooms"
          label="Bedrooms"
          type="number"
          {...register('bedrooms', { valueAsNumber: true, required: 'Bedrooms is required', min: { value: 0, message: 'Must be 0 or more' }, max: { value: 20, message: 'Must be 20 or less' } })}
          error={errors.bedrooms?.message?.toString()}
        />

        <Input
          id="whatif_bathrooms"
          label="Bathrooms"
          type="number"
          step="0.5"
          {...register('bathrooms', { valueAsNumber: true, required: 'Bathrooms is required', min: { value: 0, message: 'Must be 0 or more' }, max: { value: 10, message: 'Must be 10 or less' } })}
          error={errors.bathrooms?.message?.toString()}
        />

        <Input
          id="whatif_year_built"
          label="Year Built"
          type="number"
          {...register('year_built', { valueAsNumber: true, required: 'Year built is required', min: { value: 1800, message: 'Must be a valid year' }, max: { value: 2100, message: 'Must be a valid year' } })}
          error={errors.year_built?.message?.toString()}
        />

        <Input
          id="whatif_lot_size"
          label="Lot Size"
          type="number"
          {...register('lot_size', { valueAsNumber: true, required: 'Lot size is required', min: { value: 100, message: 'Must be at least 100' }, max: { value: 100000, message: 'Must be at most 100000' } })}
          error={errors.lot_size?.message?.toString()}
        />

        <Input
          id="whatif_distance_to_city_center"
          label="Distance to City Center"
          type="number"
          step="0.1"
          {...register('distance_to_city_center', { valueAsNumber: true, required: 'Distance is required', min: { value: 0, message: 'Must be 0 or more' }, max: { value: 100, message: 'Must be 100 or less' } })}
          error={errors.distance_to_city_center?.message?.toString()}
        />

        <Input
          id="whatif_school_rating"
          label="School Rating"
          type="number"
          step="0.1"
          {...register('school_rating', { valueAsNumber: true, required: 'School rating is required', min: { value: 0, message: 'Must be at least 0' }, max: { value: 10, message: 'Must be at most 10' } })}
          error={errors.school_rating?.message?.toString()}
        />
      </div>

      <div className="pt-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Running what-if…' : 'Run What-If'}
        </Button>
      </div>
    </form>
  )
}
