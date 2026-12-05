'use server'

import { db } from '@/lib/db'
import { rsvps } from '@/lib/db/schema'

export type RsvpState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  attending?: boolean
  errors?: Partial<Record<'fullName' | 'email' | 'attending' | 'guests', string>>
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value: FormDataEntryValue | null, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function submitRsvp(_prev: RsvpState, formData: FormData): Promise<RsvpState> {
  if (clean(formData.get('website'), 200)) {
    return { status: 'success', attending: true }
  }

  const fullName = clean(formData.get('fullName'), 120)
  const email = clean(formData.get('email'), 200).toLowerCase()
  const attendingRaw = clean(formData.get('attending'), 5)
  const guests = Number(clean(formData.get('guests'), 2) || '1')
  const allergies = clean(formData.get('allergies'), 1000)
  const message = clean(formData.get('message'), 1000)

  const errors: RsvpState['errors'] = {}
  if (fullName.length < 2) errors.fullName = 'Inserisci il tuo nome e cognome.'
  if (!EMAIL_RE.test(email)) errors.email = 'Inserisci un indirizzo email valido.'
  if (attendingRaw !== 'yes' && attendingRaw !== 'no') errors.attending = 'Facci sapere se ci sarai.'
  const attending = attendingRaw === 'yes'
  if (attending && (!Number.isInteger(guests) || guests < 1 || guests > 6)) {
    errors.guests = 'Indica un numero di persone tra 1 e 6.'
  }

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Controlla i campi evidenziati.', errors }
  }

  try {
    await db.insert(rsvps).values({
      fullName,
      email,
      attending,
      guests: attending ? guests : 0,
      allergies: allergies || null,
      message: message || null,
    })
    return { status: 'success', attending }
  } catch (error) {
    console.error('RSVP insert failed', error)
    return {
      status: 'error',
      message: 'Qualcosa è andato storto. Riprova tra qualche istante.',
    }
  }
}
