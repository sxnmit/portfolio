export const ballColors: Record<number, string> = {
  1: '#f4b41a',
  2: '#1e4fa3',
  3: '#d2362b',
  4: '#5b3a99',
  5: '#ee7a22',
  6: '#1f7a4c',
}

/** A small pool ball, used wherever a role is named. */
export function Ball({
  number,
  size = 28,
  sunk = false,
  onDark = false,
}: {
  number: number
  size?: number
  sunk?: boolean
  /** Set when the ball sits on a dark background. */
  onDark?: boolean
}) {
  const color = ballColors[number]
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="14"
        cy="14"
        r="13"
        fill={sunk ? 'transparent' : color}
        stroke={color}
        strokeWidth="2"
      />
      {!sunk && <circle cx="14" cy="14" r="6.5" fill="#fff" />}
      <text
        x="14"
        y="14"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="9"
        fontWeight="700"
        fill={sunk ? (onDark ? '#fff' : color) : '#12233d'}
      >
        {number}
      </text>
    </svg>
  )
}
