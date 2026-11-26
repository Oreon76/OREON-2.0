type IconProps = {
  className?: string
}

export function BoltMarkIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M13.2 2 4.6 13.4h5.7l-.9 8.6 8.6-11.4h-5.7l.9-8.6Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function BoltIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M13.2 2.5 5 13.4h5.4l-.7 8.1 8.2-11H12.7l.5-8Z"
        fill="none"
      />
    </svg>
  )
}

export function TargetIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="8.25" fill="none" />
      <circle cx="12" cy="12" r="3.25" fill="none" />
      <path d="M12 1.75v4M12 18.25v4M1.75 12h4M18.25 12h4" fill="none" />
    </svg>
  )
}

export function InfinityIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M18.4 8.25c-3.1 0-4.7 3.75-6.4 3.75s-3.3-3.75-6.4-3.75a3.75 3.75 0 0 0 0 7.5c3.1 0 4.7-3.75 6.4-3.75s3.3 3.75 6.4 3.75a3.75 3.75 0 0 0 0-7.5Z"
        fill="none"
      />
    </svg>
  )
}

export function PlayIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M9 7.2v9.6L16.5 12 9 7.2Z" fill="currentColor" />
    </svg>
  )
}
