'use client'

import { useActionState, useState } from 'react'
import { submitRsvp, type RsvpState } from '@/app/actions/rsvp'
import { cn } from '@/lib/utils'

const initialState: RsvpState = { status: 'idle' }

const fieldClass =
  'w-full border-0 border-b border-input bg-transparent px-0 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-0'
const labelClass = 'text-xs uppercase tracking-[0.25em] text-muted-foreground'

export function RsvpForm() {
  const [state, formAction, pending] = useActionState(submitRsvp, initialState)
  const [attending, setAttending] = useState<'yes' | 'no' | null>(null)

  if (state.status === 'success') {
    return (
      <div role="status" className="flex flex-col items-center py-12 text-center">
        <p className="font-serif text-4xl italic text-primary">Grazie di cuore</p>
        <p className="mt-4 max-w-sm text-pretty leading-relaxed text-muted-foreground">
          {state.attending
            ? 'Abbiamo ricevuto la tua conferma. Non vediamo l’ora di festeggiare insieme a te a Roma.'
            : 'Ci mancherai! Grazie per avercelo fatto sapere, ti penseremo in quel giorno speciale.'}
        </p>
      </div>
    )
  }

  const errors = state.errors ?? {}

  return (
    <form action={formAction} noValidate className="flex flex-col gap-10">
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor="website">Sito web</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="fullName" className={labelClass}>
            Nome e cognome
          </label>
          <input
            id="fullName"
            name="fullName"
            required
            autoComplete="name"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className={fieldClass}
          />
          {errors.fullName && (
            <p id="fullName-error" className="text-sm text-destructive">
              {errors.fullName}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={fieldClass}
          />
          {errors.email && (
            <p id="email-error" className="text-sm text-destructive">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <fieldset aria-describedby={errors.attending ? 'attending-error' : undefined}>
        <legend className={labelClass}>Ci sarai?</legend>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {[
            { value: 'yes' as const, label: 'Sì, con gioia' },
            { value: 'no' as const, label: 'Purtroppo no' },
          ].map((option) => (
            <label
              key={option.value}
              className={cn(
                'flex cursor-pointer items-center justify-center border px-4 py-4 text-center font-serif text-xl transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                attending === option.value
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-input hover:border-primary',
              )}
            >
              <input
                type="radio"
                name="attending"
                value={option.value}
                className="sr-only"
                onChange={() => setAttending(option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>
        {errors.attending && (
          <p id="attending-error" className="mt-2 text-sm text-destructive">
            {errors.attending}
          </p>
        )}
      </fieldset>

      {attending !== 'no' && (
        <div className="grid gap-10 md:grid-cols-[10rem_1fr]">
          <div className="flex flex-col gap-1">
            <label htmlFor="guests" className={labelClass}>
              Persone
            </label>
            <select
              id="guests"
              name="guests"
              defaultValue="1"
              aria-invalid={!!errors.guests}
              aria-describedby={errors.guests ? 'guests-error' : undefined}
              className={fieldClass}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            {errors.guests && (
              <p id="guests-error" className="text-sm text-destructive">
                {errors.guests}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="allergies" className={labelClass}>
              Allergie o intolleranze gravi <span className="normal-case tracking-normal">(solo se presenti)</span>
            </label>
            <input
              id="allergies"
              name="allergies"
              placeholder="Es. celiachia, allergia alla frutta a guscio"
              className={fieldClass}
            />
          </div>
        </div>
      )}

      <div className="flex flex-col gap-1">
        <label htmlFor="message" className={labelClass}>
          Un messaggio per gli sposi <span className="normal-case tracking-normal">(facoltativo)</span>
        </label>
        <textarea id="message" name="message" rows={3} className={cn(fieldClass, 'resize-none')} />
      </div>

      {state.status === 'error' && state.message && (
        <p role="alert" className="text-center text-sm text-destructive">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mx-auto bg-primary px-12 py-4 text-xs uppercase tracking-[0.3em] text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? 'Invio in corso…' : 'Invia la risposta'}
      </button>
    </form>
  )
}
