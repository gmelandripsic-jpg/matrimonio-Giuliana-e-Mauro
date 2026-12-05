import Image from 'next/image'
import { wedding } from '@/lib/wedding'

export function Benvenuti() {
  return (
    <section aria-label="Benvenuti" className="border-y border-accent/50 bg-card px-6 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-14 md:flex-row md:gap-16">
        <div className="flex flex-1 flex-col items-center gap-8 text-center text-xl font-light leading-relaxed md:text-2xl md:leading-relaxed">
          <p className="text-pretty">
            Siamo felicissimi di festeggiare con voi il nostro matrimonio a bordo di{' '}
            <span className="font-serif text-primary">{wedding.venue.name}</span>.
          </p>
          <p className="text-pretty">
            Un luogo a Roma che non assomiglia a nessun altro: uno storico ed elegante galleggiante sul Tevere, nascosto
            tra i riflessi della città eterna, a pochi passi da Piazza del Popolo.
          </p>
          <p className="text-pretty">
            Ci saranno un rito simbolico, una cena con musica dal vivo e una lunga serata di festa, insieme a nostra
            figlia Sofia.
          </p>
          <p className="text-pretty font-serif text-2xl text-primary md:text-3xl">
            E c&apos;è una sorpresa che vi aspetta durante la serata: non vi diciamo altro.
          </p>
        </div>

        <div className="w-full max-w-md flex-1 border border-accent/50 p-2 shadow-sm md:max-w-none">
          <Image
            src="/images/festa-matrimonio.jpg"
            alt="Illustrazione art déco dell'invito: una coppia anni Venti si bacia tra piume e un grammofono dorato. Festa di matrimonio, sabato 5 giugno 2027, al centro di Roma, The Boat by Gregory's, ore 18.30."
            width={858}
            height={858}
            className="h-auto w-full"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </div>
    </section>
  )
}
