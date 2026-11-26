type IconProps = {
  className?: string
}

export function CaffeineIcon({ className }: IconProps) {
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
      <ellipse
        cx="12"
        cy="12"
        rx="6.5"
        ry="9"
        transform="rotate(24 12 12)"
        fill="none"
      />
      <path
        d="M7.9 6.8c3.6 3 5.2 7.6 3.5 11.7"
        fill="none"
      />
    </svg>
  )
}

export function TaurineIcon({ className }: IconProps) {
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
      <circle cx="6.2" cy="12" r="2.4" fill="none" />
      <circle cx="17.8" cy="12" r="2.4" fill="none" />
      <path d="M8.6 12h6.8" fill="none" />
      <path d="M6.2 9.6V5.2M17.8 18.8v-4.4" fill="none" />
    </svg>
  )
}

export function VitaminsIcon({ className }: IconProps) {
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
      <rect
        x="4.6"
        y="7.2"
        width="14.8"
        height="9.6"
        rx="4.8"
        transform="rotate(-34 12 12)"
        fill="none"
      />
      <path
        d="m9.2 14.8 5.6-5.6"
        fill="none"
      />
    </svg>
  )
}
