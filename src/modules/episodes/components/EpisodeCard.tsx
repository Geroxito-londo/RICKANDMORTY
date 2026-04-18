import { Link } from '@tanstack/react-router'
import { Card } from '../../../design-system/atoms/Card'
import type { Episode } from '../schemas/episode.schema'

export function EpisodeCard({ episode }: { episode: Episode }) {
  return (
    <Link
      to="/episodes/$episodeId"
      params={{ episodeId: String(episode.id) }}
      className="focus-ring block"
    >
      <Card className="h-full space-y-4">
        <div className="rounded-[24px] bg-app-accent-soft px-4 py-5">
          <p className="font-display text-3xl font-bold text-app-text">
            {episode.episode}
          </p>
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold text-app-text">
            {episode.name}
          </h3>
          <p className="mt-1 text-sm text-app-muted">{episode.air_date}</p>
        </div>
        <p className="text-sm leading-6 text-app-muted">
          Characters: {episode.characters.length}
        </p>
      </Card>
    </Link>
  )
}
