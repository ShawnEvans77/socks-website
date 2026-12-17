/** A sock pulled out wide: a curved band with a cuff at both ends, the app's start button. */
export function Band({ label, length = 440 }: { label: string; length?: number }) {
  const ends = [36, length - 36]
  const near = (11 * 440) / length
  const stripes = `0 ${near} 2 3 2 ${100 - 2 * (near + 7)} 2 3 2 ${near}`
  const id = `band-${label.replace(/\W/g, '')}`
  return (
    <svg viewBox={`0 0 ${length} 124`} aria-hidden="true">
      <defs>
        <path id={id} d={`M34 40Q${length / 2} 92 ${length - 34} 40`} pathLength="100" />
      </defs>
      <g className="band-edge" transform="translate(0 8)">
        <use href={`#${id}`} />
        {ends.map((x, n) => <Cuff key={x} x={x} turn={n ? -16 : 16} />)}
      </g>
      <g className="band-face">
        <use href={`#${id}`} />
        <use className="band-stripes" href={`#${id}`} strokeDasharray={stripes} />
        {ends.map((x, n) => <Cuff key={x} x={x} turn={n ? -16 : 16} />)}
        <text dy="13">
          <textPath href={`#${id}`} startOffset="50%">{label}</textPath>
        </text>
      </g>
    </svg>
  )
}

function Cuff({ x, turn }: { x: number; turn: number }) {
  return (
    <g className="band-cuff" transform={`translate(${x} 41) rotate(${turn})`}>
      <rect x="-24" y="-39" width="48" height="78" rx="13" />
      <path d="M-11-22h22M-11-7.5h22M-11 7.5h22M-11 22h22" />
    </g>
  )
}
