type ArrowIconProps = {
  className?: string
}

export function ArrowIcon({ className }: ArrowIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 12h15" fill="none" />
      <path d="m13 6 6 6-6 6" fill="none" />
    </svg>
  )
}
