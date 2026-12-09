import LegalBlocks from './LegalBlocks.jsx'

export default function LegalSection({ section, index }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24">
      <h2
        id={`${section.id}-title`}
        className="group mb-4 flex scroll-mt-24 items-baseline gap-3 font-display text-2xl uppercase leading-none text-ink sm:text-[1.75rem]"
      >
        <span aria-hidden="true" className="font-ui text-[11px] font-bold tracking-[0.2em] text-heading">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="flex items-baseline gap-2">
          {section.title}
          <a
            href={`#${section.id}`}
            className="font-sans text-base text-ink-soft/40 opacity-0 transition-opacity hover:text-heading focus-visible:opacity-100 group-hover:opacity-100 print:hidden"
          >
            <span aria-hidden="true">#</span>
            <span className="sr-only">Enlace directo a {section.title}</span>
          </a>
        </span>
      </h2>

      <LegalBlocks blocks={section.blocks} />
    </section>
  )
}
