import { DecoDivider } from '@/components/section-heading'
import { wedding } from '@/lib/wedding'

export function SiteFooter() {
  return (
    <footer className="flex flex-col items-center bg-primary px-6 py-20 text-center text-primary-foreground">
      <p className="font-serif text-4xl">
        {wedding.bride} <span className="text-accent">&amp;</span> {wedding.groom}
      </p>
      <DecoDivider className="mt-6" />
      <p className="mt-6 text-sm uppercase tracking-[0.3em] text-primary-foreground/80">
        {wedding.shortDate} · {wedding.venue.name} · {wedding.city}
      </p>
    </footer>
  )
}
