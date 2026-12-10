import { Link, isRouteErrorResponse, useRouteError } from 'react-router'
import { ArrowLeft, Compass, RefreshCw, TriangleAlert } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type StatusScreenProps = {
  code: string
  title: string
  description: string
  icon: LucideIcon
  showReload?: boolean
}

function StatusScreen({ code, title, description, icon: Icon, showReload }: StatusScreenProps) {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="pd-float relative mb-8">
        <span className="absolute inset-0 -z-10 scale-150 rounded-full bg-[var(--glow)] opacity-20 blur-3xl" />
        <div className="pd-tilt pd-surface flex h-24 w-24 items-center justify-center rounded-[28px]">
          <Icon size={38} className="pd-depth text-[var(--brand)]" strokeWidth={1.6} />
        </div>
      </div>
      <p className="pd-eyebrow">{code}</p>
      <h2 className="pd-page-title mt-2">{title}</h2>
      <p className="mt-3 max-w-md text-[14px] leading-relaxed text-[var(--text-secondary)]">{description}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/dashboard"
          className="pd-button pd-button-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-semibold"
        >
          <ArrowLeft size={15} />
          Back to overview
        </Link>
        {showReload && (
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="pd-button inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-raised)] px-4 py-2.5 text-[13px] font-semibold text-[var(--text-primary)]"
          >
            <RefreshCw size={15} />
            Reload
          </button>
        )}
      </div>
    </section>
  )
}

export function NotFoundPage() {
  return (
    <StatusScreen
      code="Error 404"
      title="This page drifted off"
      description="The page you're looking for doesn't exist or has moved. Press Ctrl/⌘ + K to search for it."
      icon={Compass}
    />
  )
}

/** Router-level error boundary: a crash in one page never blanks the app. */
export function RouteErrorPage() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Unknown error'

  return (
    <div className="min-h-dvh bg-[var(--canvas)] p-6">
      <StatusScreen
        code="Something went wrong"
        title="We hit an unexpected error"
        description={`This screen failed to load (${message}). Reloading usually fixes it. A new version may have been deployed.`}
        icon={TriangleAlert}
        showReload
      />
    </div>
  )
}
