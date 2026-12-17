import { Fragment } from 'react'

/** The few marks the release notes use: **bold**, `code` and *slanted* words. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g)
  return parts.map((part, n) => {
    if (part.startsWith('**')) return <strong key={n} className="font-semibold">{part.slice(2, -2)}</strong>
    if (part.startsWith('`')) return <code key={n} className="rounded-md bg-quiet px-1.5 py-0.5 text-[0.9em]">{part.slice(1, -1)}</code>
    if (part.startsWith('*') && part.length > 2) return <em key={n} className="not-italic font-medium">{part.slice(1, -1)}</em>
    return <Fragment key={n}>{part}</Fragment>
  })
}
