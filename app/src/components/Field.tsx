import { useState, type InputHTMLAttributes } from 'react'
import { Eye, EyeOff } from 'lucide-react'

const base = 'mt-1 w-full rounded-xl border bg-white px-3 text-base focus:border-violet'

export function Field({ id, label, error, hint, multiline, ...props }: { id: string; label: string; error?: string; hint?: string; multiline?: boolean } & InputHTMLAttributes<HTMLInputElement & HTMLTextAreaElement>) {
  const [shown, setShown] = useState(false)
  const isPassword = props.type === 'password'
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined
  const common = { id, name: id, 'aria-invalid': !!error, 'aria-describedby': describedBy, className: `${base} ${error ? 'border-red-600' : 'border-line'} ${multiline ? 'py-3' : 'h-12'} ${isPassword ? 'pr-12' : ''}` }
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      {multiline ? (
        <textarea rows={6} {...common} {...(props as object)} />
      ) : (
        <div className="relative">
          <input {...common} {...props} type={isPassword && shown ? 'text' : props.type} />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShown((v) => !v)}
              aria-label={shown ? 'Hide password' : 'Show password'}
              aria-pressed={shown}
              className="absolute right-1 top-1 grid h-12 w-11 place-items-center rounded-lg text-ink-muted hover:text-ink"
            >
              {shown ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
            </button>
          )}
        </div>
      )}
      {error ? <p id={`${id}-err`} className="mt-1 text-sm text-red-700">{error}</p> : hint ? <p id={`${id}-hint`} className="mt-1 text-sm text-ink-muted">{hint}</p> : null}
    </div>
  )
}

export function FormError({ children }: { children?: string }) {
  return children ? <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{children}</p> : null
}
