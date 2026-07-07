'use client'

import { useForm } from 'react-hook-form'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import type { HouseFeatures } from './lib/api-estimator'

interface EstimatorFormProps {
  onSubmit: (values: HouseFeatures) => Promise<void>
}

const defaultValues: HouseFeatures = {
  square_footage: 1500,
  bedrooms: 3,
  bathrooms: 2,
  year_built: 2000,
  lot_size: 5000,
  distance_to_city_center: 5,
  school_rating: 7,
}

export default function EstimatorForm({ onSubmit }: EstimatorFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<HouseFeatures>({ defaultValues })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-slate-900">Estimate Property Value</h2>

      <div className="grid gap-4 md:grid-cols-2">
        <Input
          id="square_footage"
          label="Square Footage"
          type="number"
          step="1"
          min="100"
          max="20000"
          {...register('square_footage', {
            required: 'Square footage is required',
            valueAsNumber: true,
            min: { value: 100, message: 'Must be at least 100' },
            max: { value: 20000, message: 'Must be at most 20000' },
          })}
          error={errors.square_footage?.message?.toString()}
        />

        <Input
          id="bedrooms"
          label="Bedrooms"
          type="number"
          step="1"
          min="0"
          max="20"
          {...register('bedrooms', {
            required: 'Bedrooms count is required',
            valueAsNumber: true,
            min: { value: 0, message: 'Must be 0 or more' },
            max: { value: 20, message: 'Must be at most 20' },
          })}
          error={errors.bedrooms?.message?.toString()}
        />

        <Input
          id="bathrooms"
          label="Bathrooms"
          type="number"
          step="0.5"
          min="0"
          max="10"
          {...register('bathrooms', {
            required: 'Bathrooms count is required',
            valueAsNumber: true,
            min: { value: 0, message: 'Must be 0 or more' },
            max: { value: 10, message: 'Must be at most 10' },
          })}
          error={errors.bathrooms?.message?.toString()}
        />

        <Input
          id="year_built"
          label="Year Built"
          type="number"
          step="1"
          min="1800"
          max="2100"
          {...register('year_built', {
            required: 'Year built is required',
            valueAsNumber: true,
            min: { value: 1800, message: 'Must be a valid year' },
            max: { value: 2100, message: 'Must be a valid year' },
          })}
          error={errors.year_built?.message?.toString()}
        />

        <Input
          id="lot_size"
          label="Lot Size"
          type="number"
          step="10"
          min="100"
          max="100000"
          {...register('lot_size', {
            required: 'Lot size is required',
            valueAsNumber: true,
            min: { value: 100, message: 'Must be at least 100' },
            max: { value: 100000, message: 'Must be at most 100000' },
          })}
          error={errors.lot_size?.message?.toString()}
        />

        <Input
          id="distance_to_city_center"
          label="Distance to City Center"
          type="number"
          step="0.1"
          min="0"
          max="100"
          {...register('distance_to_city_center', {
            required: 'Distance is required',
            valueAsNumber: true,
            min: { value: 0, message: 'Must be 0 or more' },
            max: { value: 100, message: 'Must be at most 100' },
          })}
          error={errors.distance_to_city_center?.message?.toString()}
        />

        <Input
          id="school_rating"
          label="School Rating"
          type="number"
          step="0.1"
          min="0"
          max="10"
          {...register('school_rating', {
            required: 'School rating is required',
            valueAsNumber: true,
            min: { value: 0, message: 'Must be at least 0' },
            max: { value: 10, message: 'Must be at most 10' },
          })}
          error={errors.school_rating?.message?.toString()}
        />
      </div>

      <div className="pt-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Estimating…' : 'Estimate Price'}
        </Button>
      </div>
    </form>
  )
}
