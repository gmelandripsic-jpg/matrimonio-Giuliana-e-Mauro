import Image from 'next/image'
import { DecoDivider } from '@/components/section-heading'
import { wedding } from '@/lib/wedding'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="px-6 pb-20 pt-28 md:pb-28 md:pt-32">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 md:flex-row md:gap-16">
        <div className="rise relative aspect-[560/630] w-full max-w-sm md:max-w-none md:flex-1">
          <Image
            src="/images/grammofono-piume.png"
            alt="Illustrazione art déco: piume di struzzo color avorio dentro un arco dorato, con un grammofono in ottone al centro"
            fill
            priority
            sizes="(min-width: 768px) 45vw, 90vw"
            className="object-contain"
          />
        </div>

        <div className="flex flex-col items-center text-center text-primary md:flex-1">
          <p className="rise text-3xl font-light uppercase tracking-[0.08em] md:text-4xl" style={{ animationDelay: '150ms' }}>
            Siete invitati
          </p>
          <p className="rise mt-2 text-2xl font-light md:text-3xl" style={{ animationDelay: '250ms' }}>
            alla festa di matrimonio di
          </p>
          <h1
            id="hero-title"
            className="rise mt-8 text-balance font-serif text-6xl leading-tight md:text-7xl"
            style={{ animationDelay: '400ms' }}
          >
            {wedding.bride} <span className="text-accent">&amp;</span> {wedding.groom}
          </h1>
          <DecoDivider className="rise mt-8" />
          <p className="rise mt-8 text-2xl font-light md:text-3xl" style={{ animationDelay: '550ms' }}>
            {wedding.dateLabel}
          </p>
          <p className="rise mt-4 text-2xl font-light md:text-3xl" style={{ animationDelay: '650ms' }}>
            {wedding.venue.name}
          </p>
          <p
            className="rise mt-6 max-w-sm text-pretty text-xl font-light leading-relaxed text-foreground"
            style={{ animationDelay: '750ms' }}
          >
            {wedding.venue.tagline} Sul Tevere, a pochi passi da Piazza del Popolo.
<br />
Divertimenti, sorrisi, musica e una sorpresa tutta per voi.

          </p>
          <a
            href="#rsvp"
            className="rise mt-10 border border-primary px-8 py-4 text-sm uppercase tracking-[0.3em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            style={{ animationDelay: '900ms' }}
          >
            Conferma la tua presenza
          </a>
        </div>
      </div>
    </section>
  )
}
