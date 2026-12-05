import { MapPin } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { mapsUrl, wedding } from '@/lib/wedding'

export function Programma() {
  const { venue } = wedding

  return (
    <section
      aria-labelledby="programma-title"
      id="programma"
      className="scroll-mt-8 bg-primary px-6 py-24 text-primary-foreground md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Informazioni" title="Dove e quando" id="programma-title" light />

        <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col items-center border border-accent/60 px-8 py-12 text-center">
            <h3 className="text-sm uppercase tracking-[0.3em] text-accent">Dove</h3>
            <p className="mt-5 text-balance font-serif text-4xl">{venue.name}</p>
            <address className="mt-3 text-lg not-italic leading-relaxed text-primary-foreground/85">
              {venue.address}
              <br />a pochi passi da Piazza del Popolo
            </address>
            <p className="mt-6 max-w-sm text-pretty text-lg font-light leading-relaxed">{venue.description}</p>
            <a
              href={mapsUrl(venue.name, venue.address)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 bg-accent px-7 py-4 text-sm uppercase tracking-[0.25em] text-accent-foreground transition-opacity hover:opacity-90"
            >
              <MapPin className="size-4" aria-hidden />
              Apri in Google Maps
              <span className="sr-only">(si apre in una nuova scheda)</span>
            </a>
          </div>

          <div className="flex flex-col items-center justify-center border border-accent/60 px-8 py-12 text-center">
            <h3 className="text-sm uppercase tracking-[0.3em] text-accent">Quando</h3>
            <p className="mt-5 font-serif text-4xl">{wedding.dateLabel}</p>
            <p className="mt-3 font-serif text-3xl text-accent">ore 18.00</p>
            <p className="mt-8 max-w-sm text-balance text-lg uppercase leading-relaxed tracking-[0.15em]">
              Vi chiediamo la massima puntualità, per non perdervi le cose belle.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-24 max-w-3xl">
          <h3 className="text-center font-serif text-4xl md:text-5xl">La serata</h3>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3 text-accent" aria-hidden>
            <span className="h-px w-12 bg-accent/70" />
            <span className="size-1.5 rotate-45 bg-accent" />
            <span className="h-px w-12 bg-accent/70" />
          </div>

          <ol className="mt-12 flex flex-col">
            {wedding.schedule.map((item) => (
              <li
                key={item.time}
                className="flex flex-col gap-2 border-t border-primary-foreground/20 py-7 first:border-t-0 md:flex-row md:gap-10"
              >
                <p className="flex shrink-0 items-baseline gap-2 md:w-40 md:flex-col md:items-end md:gap-0 md:text-right">
                  <span className="font-serif text-3xl text-accent">{item.time}</span>
                  {item.approx && (
                    <span className="text-xs uppercase tracking-[0.25em] text-primary-foreground/70">circa</span>
                  )}
                </p>
                <div className="flex flex-col gap-1">
                  <p className="font-serif text-2xl md:text-3xl">{item.title}</p>
                  {item.note && (
                    <p className="text-pretty text-lg font-light leading-relaxed text-primary-foreground/85">
                      {item.note}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
