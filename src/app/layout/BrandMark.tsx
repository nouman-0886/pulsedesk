/** Dimensional logo mark: a stacked "pulse" glyph on a glowing tile. */
export function BrandMark({ size = 38 }: { size?: number }) {
  return (
    <span
      className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-[11px] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"
      style={{
        width: size,
        height: size,
        background: 'linear-gradient(145deg, #2a6b55 0%, #12382c 55%, #081a12 100%)',
        boxShadow:
          '0 8px 18px -6px rgb(18 56 44 / 0.6), inset 0 1px 0 rgb(255 255 255 / 0.22), inset 0 -2px 6px rgb(0 0 0 / 0.3)',
      }}
      aria-hidden="true"
    >
      <span className="absolute -right-2 -top-3 h-6 w-6 rounded-full bg-[#3ef0a1]/40 blur-md" />
      <svg width={size * 0.58} height={size * 0.58} viewBox="0 0 24 24" fill="none" className="relative">
        <path
          d="M2 12h4l2.5-6 4 12 3-8 1.5 2H22"
          stroke="url(#pd-mark)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="pd-mark" x1="2" y1="6" x2="22" y2="18" gradientUnits="userSpaceOnUse">
            <stop stopColor="#c6ffe3" />
            <stop offset="0.6" stopColor="#3ef0a1" />
            <stop offset="1" stopColor="#ff9163" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  )
}
