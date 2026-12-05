import { ExternalLink } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { wedding } from '@/lib/wedding'

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfp_NfixJiIXs1LoJMwDS2AJxe5BUHqWL7riAk58zsZfJ3e4A/viewform?usp=header'
const GOOGLE_FORM_EMBED_URL =
  'https://google.com'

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
          piatti personalizzati. Se però hai un&apos;allergia o un&apos;intolleranza importante, segnalacela qui sotto:
          cercheremo insieme una soluzione.
        </p>

        <div className="relative mt-14 border border-accent bg-card px-4 py-8 text-center md:px-8 md:py-10">
          <p className="mx-auto max-w-md text-base font-light leading-relaxed text-muted-foreground">
            Compila il modulo qui sotto oppure aprilo in una nuova pagina per confermare la tua partecipazione.
          </p>

          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto mt-6 inline-flex items-center gap-2 bg-primary px-7 py-4 text-sm uppercase tracking-[0.25em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            Apri il modulo RSVP
            <ExternalLink className="size-4" aria-hidden />
            <span className="sr-only">(si apre in una nuova scheda)</span>
          </a>

          <div className="mt-8 overflow-hidden border border-accent/60 bg-background">
            <iframe
              src={GOOGLE_FORM_EMBED_URL}
              title="Modulo di conferma presenza matrimonio Giuliana e Mauro"
              className="h-[780px] w-full"
              loading="lazy"
            >
              Caricamento modulo in corso...
            </iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
