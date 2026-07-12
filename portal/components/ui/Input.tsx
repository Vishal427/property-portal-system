import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export default function Input({ label, className = '', error, id, ...props }: InputProps) {
  const errorId = error ? `${id ?? props.name}-error` : undefined

  return (
    <label className="space-y-2 text-sm font-medium text-slate-700" htmlFor={id ?? (typeof props.name === 'string' ? props.name : undefined)}>
      <span>{label}</span>
      <input
        id={id ?? (typeof props.name === 'string' ? props.name : undefined)}
        aria-describedby={errorId}
        aria-invalid={error ? 'true' : undefined}
        className={`w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${
          error ? 'border-red-400 focus:ring-red-100' : ''
        } ${className}`}
        {...props}
      />
      {error ? (
        <p id={errorId} className="text-sm text-red-600 transition-opacity duration-200">
          {error}
        </p>
      ) : null}
    </label>
  )
}
