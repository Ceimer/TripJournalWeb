import { useEffect, useState } from 'react'

function useActiveSection(sections) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '')

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean)

    if (!elements.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [sections])

  return activeId
}

function sectionLinkClassName(isActive) {
  return [
    'flex items-baseline gap-2.5 border-l-2 py-2.5 pl-3 pr-2 font-ui text-[11px] uppercase leading-snug tracking-wider transition-colors',
    isActive
      ? 'border-primary bg-surface text-ink'
      : 'border-transparent text-ink-soft hover:border-line-strong hover:text-ink',
  ].join(' ')
}

function SectionLinks({ sections, activeId }) {
  return sections.map((section, index) => (
    <li key={section.id}>
      <a
        href={`#${section.id}`}
        className={sectionLinkClassName(activeId === section.id)}
        aria-current={activeId === section.id ? 'true' : undefined}
      >
        <span aria-hidden="true" className="text-[9px] text-heading">
          {String(index + 1).padStart(2, '0')}
        </span>
        {section.title}
      </a>
    </li>
  ))
}

export default function TableOfContents({ sections }) {
  const activeId = useActiveSection(sections)

  return (
    <>
      <details className="clip-corner mb-8 border border-line bg-surface px-4 pb-3 lg:hidden print:hidden">
        <summary className="cursor-pointer py-3 font-ui text-[11px] font-bold uppercase tracking-[0.2em] text-heading">
          Índice del documento
        </summary>
        <ul className="mt-1 border-l border-line">
          <SectionLinks sections={sections} activeId={activeId} />
        </ul>
      </details>

      <nav aria-label="Índice del documento" className="hidden lg:block print:hidden">
        <div className="sticky top-24">
          <p className="mb-3 font-ui text-[10px] font-bold uppercase tracking-[0.3em] text-ink-soft">
            // En este documento
          </p>
          <ul className="space-y-0.5 border-l border-line">
            <SectionLinks sections={sections} activeId={activeId} />
          </ul>
        </div>
      </nav>
    </>
  )
}
