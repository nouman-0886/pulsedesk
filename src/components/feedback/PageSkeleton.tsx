/** Shown while a lazily-loaded page chunk downloads. */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading page" className="space-y-6 pd-fade-in">
      <div className="space-y-3">
        <div className="pd-skeleton h-3 w-32" />
        <div className="pd-skeleton h-8 w-72 max-w-full" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="pd-skeleton h-[132px] rounded-[var(--radius-lg)]" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.7fr_0.8fr]">
        <div className="pd-skeleton h-[320px] rounded-[var(--radius-lg)]" />
        <div className="pd-skeleton h-[320px] rounded-[var(--radius-lg)]" />
      </div>
    </div>
  )
}
