'use client'
import { useId } from 'react'
import s from './Input.module.css'
export function Input({ label, error, id, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  const generated = useId(); const inputId = id || generated
  return <div className={s.field}><label className={s.field__label} htmlFor={inputId}>{label}</label><input className={s.field__input} id={inputId} aria-invalid={!!error} aria-describedby={error ? `${inputId}-error` : undefined} {...props}/>{error && <span className={s.field__error} id={`${inputId}-error`}>{error}</span>}</div>
}
