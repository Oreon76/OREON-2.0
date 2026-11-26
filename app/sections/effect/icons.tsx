type IconProps = {
  className?: string
}

export function EnergyIcon({ className }: IconProps) {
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

export function FocusIcon({ className }: IconProps) {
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

export function ClarityIcon({ className }: IconProps) {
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
        d="M12 2.4 14.3 9.7 21.6 12l-7.3 2.3L12 21.6l-2.3-7.3L2.4 12l7.3-2.3L12 2.4Z"
        fill="none"
      />
      <circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function EnduranceIcon({ className }: IconProps) {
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
