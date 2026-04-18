import { Link } from '@tanstack/react-router'

export function NotFoundPage() {
  return (
    <section className="rounded-[28px] border border-app-border bg-app-surface p-8 shadow-app-card">
      <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-app-accent">
        Portal perdido
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold text-app-text">
        Esa dimensión no existe.
      </h1>
      <p className="mt-3 max-w-xl text-sm text-app-muted">
        Vuelve al inicio y navega entre personajes, locaciones y episodios sin
        salirte del multiverso.
      </p>
      <Link
        to="/"
        className="focus-ring mt-6 inline-flex rounded-full bg-app-accent px-5 py-3 text-sm font-semibold text-slate-950"
      >
        Regresar al inicio
      </Link>
    </section>
  )
}
