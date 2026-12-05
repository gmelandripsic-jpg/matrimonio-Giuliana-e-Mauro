import { ExternalLink } from 'lucide-react'
import { CopyButton } from '@/components/copy-button'
import { SectionHeading } from '@/components/section-heading'
import { wedding } from '@/lib/wedding'

const labelClass = 'text-sm uppercase tracking-[0.25em] text-muted-foreground'

export function Viaggio() {
  const { honeymoon } = wedding

  const bankHolder = 'Mauro Panetta'
  const bankIban = 'IT66 F030 6905 1311 0000 0000 939'
  const bankName = 'Intesa Sanpaolo'
  const paypalHolder = 'Giuliana Melandri'
  const paypalEmail = 'gmelandri.psic@gmail.com'

  return (
    <section aria-labelledby="viaggio-title" id="viaggio" className="scroll-mt-8 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Viaggio di nozze" title="Il regalo più bello" id="viaggio-title" />
        <p className="mx-auto mt-8 max-w-lg text-pretty text-center text-xl font-light leading-relaxed">
          La vostra presenza è già il dono più grande. Se desiderate farci un regalo, potete contribuire al nostro
          viaggio di nozze con un bonifico o tramite PayPal.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <article className="flex flex-col border border-accent bg-card px-6 py-10 text-center md:px-10">
            <h3 className="font-serif text-3xl text-primary">Bonifico bancario</h3>
            <dl className="mt-8 flex flex-1 flex-col gap-7">
              <div className="flex flex-col gap-1">
                <dt className={labelClass}>Intestatario</dt>
                <dd className="font-serif text-xl text-primary">{bankHolder}</dd>
              </div>
              <div className="flex flex-col items-center gap-3">
                <dt className={labelClass}>IBAN</dt>
                <dd className="flex flex-col items-center gap-4">
                  <span className="break-all font-mono text-base tracking-wider text-primary md:text-lg">
                    {bankIban}
                  </span>
                  <CopyButton value="IT66F0306905131100000000939" label="Copia IBAN" />
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className={labelClass}>Banca</dt>
                <dd className="text-lg">{bankName}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className={labelClass}>Causale</dt>
                <dd className="text-lg">{honeymoon.causale}</dd>
              </div>
            </dl>
          </article>

          <article className="flex flex-col border border-accent bg-card px-6 py-10 text-center md:px-10">
            <h3 className="font-serif text-3xl text-primary">PayPal</h3>
            <p className="mx-auto mt-6 max-w-xs text-pretty text-base font-light leading-relaxed">
              Accedi a PayPal, scegli &ldquo;Invia denaro&rdquo; e inserisci il nostro indirizzo email.
            </p>
            <dl className="mt-8 flex flex-1 flex-col gap-7">
              <div className="flex flex-col gap-1">
                <dt className={labelClass}>Intestataria</dt>
                <dd className="font-serif text-xl text-primary">{paypalHolder}</dd>
              </div>
              <div className="flex flex-col items-center gap-3">
                <dt className={labelClass}>Email PayPal</dt>
                <dd className="flex flex-col items-center gap-4">
                  <span className="break-all font-mono text-base tracking-wide text-primary md:text-lg">
                    {paypalEmail}
                  </span>
                  <CopyButton value={paypalEmail} label="Copia email" />
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className={labelClass}>Causale</dt>
                <dd className="text-lg">{honeymoon.causale}</dd>
              </div>
            </dl>
            <a
              href="https://www.paypal.com/myaccount/transfer/homepage/pay"
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto mt-10 inline-flex items-center gap-2 bg-primary px-7 py-4 text-sm uppercase tracking-[0.25em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              Vai a PayPal
              <ExternalLink className="size-4" aria-hidden />
              <span className="sr-only">(si apre in una nuova scheda)</span>
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
