interface BrandMarkProps {
  className?: string
}

export function BrandMark({ className = 'h-8 w-8' }: BrandMarkProps) {
  return (
    <img
      src="/logo.png"
      alt=""
      aria-hidden="true"
      className={`object-contain ${className}`}
    />
  )
}
