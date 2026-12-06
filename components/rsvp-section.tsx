import { ExternalLink } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { wedding } from '@/lib/wedding'

const GOOGLE_FORM_URL =
  'https://forms.gle/HUy9L7x9PMMp6qm66'

export function RsvpSection() {
  return (
    <section aria-labelledby="rsvp-title" id="rsvp" className="scroll-mt-8 bg-secondary px-6 py-24 md:py-32">
      <div className="mx-auto max-w-2xl">
        <SectionHeading eyebrow="RSVP" title="Ci sarai?" id="rsvp-title" />
        <p className="mx-auto mt-8 max-w-md text-pretty text-center text-lg font-light leading-relaxed">
          Ti chiediamo gentilmente di confermare la tua presenza entro il {wedding.rsvpDeadline}.
        </p>
        <p className="mx-auto mt-4 max-w-md text-pretty text-center text-base font-light leading-relaxed text-muted-foreground">
          Per la cena abbiamo scelto un unico menù pensato per tutti, e purtroppo non ci sarà possibile preparare
          piatti personalizzati. Se però hai un&apos;allergia o un&apos;intolleranza importante, segnalacela nel modulo:
          cercheremo insieme una soluzione.
        </p>

        <div className="relative mt-14 border border-accent bg-card px-6 py-12 text-center md:px-12 md:py-16">
          <p className="mx-auto max-w-md font-serif text-2xl text-primary">
            Conferma la tua partecipazione
          </p>
          <p className="mx-auto mt-4 max-w-md text-pretty text-base font-light leading-relaxed text-muted-foreground">
            Clicca sul pulsante qui sotto per compilare il breve modulo di risposta e segnalarci eventuali allergie o
            intolleranze.
          </p>

          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto mt-8 inline-flex items-center gap-3 bg-primary px-8 py-4 text-sm uppercase tracking-[0.25em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            Compila il modulo RSVP
            <ExternalLink className="size-4" aria-hidden />
            <span className="sr-only">(si apre in una nuova scheda)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
