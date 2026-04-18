import { Link } from '@tanstack/react-router'
import { Badge } from '../atoms/Badge'
import { Card } from '../atoms/Card'

const entries = [
  {
    to: '/characters',
    title: 'Characters',
    description: 'Busca por nombre, estado, especie, tipo y genero.',
  },
  {
    to: '/locations',
    title: 'Locations',
    description: 'Filtra por nombre, tipo y dimension con URL compartible.',
  },
  {
    to: '/episodes',
    title: 'Episodes',
    description: 'Consulta capitulos por nombre o codigo tipo S01E01.',
  },
] as const

export function HomePage() {
  return (
    <section className="space-y-5">
      <Card className="overflow-hidden">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center">
          <div>
            <Badge>Proyecto Frontend II</Badge>
            <h2 className="mt-4 font-display text-5xl font-bold text-app-text">
              Explora el universo Rick & Morty sin enredos.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-app-muted">
              Esta app usa React 19, TanStack Query, Router, nuqs, Zod,
              Tailwind CSS y Framer Motion con una estructura limpia por
              modulos.
            </p>
          </div>
          <div className="rounded-[30px] border border-app-border bg-app-surface p-5">
            <p className="text-sm font-semibold text-app-text">Checklist rapido</p>
            <ul className="mt-4 space-y-3 text-sm text-app-muted">
              <li>Filtros persistentes en URL</li>
              <li>Dark mode con tokens CSS</li>
              <li>Endpoints simples, multiples y por detalle</li>
              <li>Hooks separados y UI atomica</li>
            </ul>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        {entries.map((entry) => (
          <Card key={entry.to} className="flex flex-col justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-app-accent">
                Modulo
              </p>
              <h3 className="mt-3 font-display text-3xl font-bold text-app-text">
                {entry.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-app-muted">
                {entry.description}
              </p>
            </div>
            <Link
              to={entry.to}
              className="focus-ring inline-flex rounded-full border border-app-border bg-app-surface px-4 py-3 text-sm font-semibold text-app-text"
            >
              Entrar al modulo
            </Link>
          </Card>
        ))}
      </div>
    </section>
  )
}
