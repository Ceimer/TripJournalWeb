function Block({ block }) {
  switch (block.type) {
    case 'p':
      return <p>{block.text}</p>

    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul'
      return (
        <ListTag>
          {block.items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ListTag>
      )
    }

    case 'subheading':
      return <h3>{block.text}</h3>

    case 'table':
      return (
        <div className="mb-5 overflow-x-auto border border-line">
          <table>
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )

    case 'callout': {
      const isWarn = block.tone === 'warn'
      return (
        <aside
          className={`mb-5 border-l-2 px-4 py-3 ${
            isWarn ? 'border-dark-2 bg-surface-2/60' : 'border-primary bg-surface/70'
          }`}
        >
          {block.title && (
            <p
              className={`mb-1 font-ui text-[10px] font-bold uppercase tracking-[0.2em] ${
                isWarn ? 'text-ink' : 'text-heading'
              }`}
            >
              {block.title}
            </p>
          )}
          <p className="!mb-0 text-sm">{block.text}</p>
        </aside>
      )
    }

    default:
      return null
  }
}

export default function LegalBlocks({ blocks }) {
  return blocks.map((block, index) => <Block key={index} block={block} />)
}
