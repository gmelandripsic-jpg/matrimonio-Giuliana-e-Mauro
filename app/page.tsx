import { Benvenuti } from '@/components/benvenuti'
import { Hero } from '@/components/hero'
import { Programma } from '@/components/programma'
import { RsvpSection } from '@/components/rsvp-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Storia } from '@/components/storia'
import { Viaggio } from '@/components/viaggio'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Benvenuti />
        <Storia />
        <Programma />
        <RsvpSection />
        <Viaggio />
      </main>
      <SiteFooter />
    </>
  )
}
