const links = [
  { href: '#storia', label: 'Storia', hideOnMobile: true },
  { href: '#programma', label: 'Info' },
  { href: '#rsvp', label: 'RSVP' },
  { href: '#viaggio', label: 'Regalo', hideOnMobile: true },
]

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav
        aria-label="Navigazione principale"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-primary"
      >
        <a href="#" className="font-serif text-2xl tracking-wide">
          G <span className="text-accent">&amp;</span> M
        </a>
        <ul className="flex items-center gap-5 text-sm uppercase tracking-[0.2em] md:gap-8">
          {links.map((link) => (
            <li key={link.href} className={link.hideOnMobile ? 'hidden sm:block' : undefined}>
              <a href={link.href} className="transition-opacity hover:opacity-70">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
