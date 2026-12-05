import { cn } from '@/lib/utils'

export function DecoDivider({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('flex items-center justify-center gap-3', className)}>
      <span className="h-px w-12 bg-accent" />
      <span className="size-2 rotate-45 bg-accent" />
      <span className="h-px w-12 bg-accent" />
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  id,
  className,
  light,
}: {
  eyebrow?: string
  title: string
  id?: string
  className?: string
  light?: boolean
}) {
  return (
    <div className={cn('flex flex-col items-center text-center', className)}>
      {eyebrow && (
        <p className={cn('text-sm uppercase tracking-[0.3em]', light ? 'text-accent' : 'text-muted-foreground')}>
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          'mt-3 text-balance font-sans text-4xl font-light uppercase tracking-[0.12em] md:text-5xl',
          light ? 'text-primary-foreground' : 'text-primary',
        )}
      >
        {title}
      </h2>
      <DecoDivider className="mt-6" />
    </div>
  )
}
