interface ArrowIconProps {
  direction?: 'right' | 'external' | 'down' | 'up'
}

export function ArrowIcon({ direction = 'right' }: ArrowIconProps) {
  const rotation = { right: 0, external: -45, down: 90, up: -90 }[direction]

  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
      // the rotate property, not transform, so hover styles can still move the icon
      style={{ rotate: `${rotation}deg` }}
    >
      <path d="M4 10h11M10 5l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
