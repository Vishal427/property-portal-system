import React, { forwardRef, InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, className = '', error, id, ...props }, ref) => {
    const inputId =
      id ?? (typeof props.name === 'string' ? props.name : undefined)

    const errorId = error ? `${inputId}-error` : undefined

    return (
      <label
        className="space-y-2 text-sm font-medium text-slate-700"
        htmlFor={inputId}
      >
        {label}

        <input
          ref={ref}
          id={inputId}
          aria-describedby={errorId}
          aria-invalid={error ? 'true' : undefined}
          className={`w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${
            error ? 'border-red-400 focus:ring-red-100' : ''
          } ${className}`}
          {...props}
        />

        {error && (
          <span id={errorId} className="block text-xs text-red-600">
            {error}
          </span>
        )}
      </label>
    )
  }
)

Input.displayName = 'Input'

export default Input