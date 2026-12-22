interface BrandMarkProps {
  className?: string
  variant?: 'dark' | 'light'
}

export function BrandMark({ className = 'w-8 h-8', variant = 'dark' }: BrandMarkProps) {
  const stemColor = variant === 'light' ? '#FFFFFF' : '#7F2020'
  const markColor = variant === 'light' ? '#FFFFFF' : '#7F2020'
  const highlightColor = variant === 'light' ? '#7F2020' : '#FFFFFF'
  const ringColor =
    variant === 'light' ? 'rgba(255, 255, 255, 0.32)' : 'rgba(127, 32, 32, 0.38)'

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle Nusantara diamond frame */}
      <rect
        x="24"
        y="3"
        width="29.7"
        height="29.7"
        rx="4"
        transform="rotate(45 24 3)"
        stroke={ringColor}
        strokeWidth="1.25"
      />
      {/* Stylized chili / spice drop */}
      <path
        d="M24 12.5C20 17.5 16 22.2 16 28.2C16 32.8 19.6 36.5 24 36.5C28.4 36.5 32 32.8 32 28.2C32 22.2 28 17.5 24 12.5Z"
        fill={markColor}
      />
      {/* Inner highlight */}
      <path
        d="M22.2 23.5C20.8 25.5 20.2 27.6 20.5 29.8"
        stroke={highlightColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Botanical stem */}
      <path
        d="M24 12.5C25 9.8 27.5 8 30.2 7.5"
        stroke={stemColor}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}
