import Image from 'next/image'
import { SectionHeading } from '@/components/section-heading'
import { wedding } from '@/lib/wedding'

export function Storia() {
  return (
    <section aria-labelledby="storia-title" id="storia" className="scroll-mt-8 px-6 py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-14 md:flex-row md:gap-16">
        <div className="relative aspect-[510/630] w-full max-w-xs md:max-w-sm md:flex-1">
          <Image
            src="/images/piuma-cornice.png"
            alt="Piuma salvia e avorio con calamo dorato, racchiusa in una cornice art déco con piccoli grammofoni agli angoli"
            fill
            sizes="(min-width: 768px) 35vw, 80vw"
            className="object-contain"
          />
        </div>

        <div className="flex flex-col items-center md:flex-[1.3]">
          <SectionHeading title="La nostra storia" id="storia-title" />
          <ol className="mt-12 flex flex-col gap-10 text-center">
            {wedding.story.map((chapter) => (
              <li key={chapter.title} className="flex flex-col items-center gap-3">
                <h3 className="text-lg uppercase tracking-[0.2em] text-primary">{chapter.title}</h3>
                <p className="max-w-lg text-pretty text-xl font-light leading-relaxed">{chapter.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
