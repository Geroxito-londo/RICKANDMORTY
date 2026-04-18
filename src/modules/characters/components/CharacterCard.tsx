import { Link } from '@tanstack/react-router'
import { Badge } from '../../../design-system/atoms/Badge'
import { Card } from '../../../design-system/atoms/Card'
import type { Character } from '../schemas/character.schema'

function getTone(status: string) {
  const normalized = status.toLowerCase()
  if (normalized === 'alive') return 'success'
  if (normalized === 'dead') return 'danger'
  return 'muted'
}

export function CharacterCard({ character }: { character: Character }) {
  return (
    <Link
      to="/characters/$characterId"
      params={{ characterId: String(character.id) }}
      className="focus-ring block"
    >
      <Card className="h-full overflow-hidden p-0">
        <img
          src={character.image}
          alt={character.name}
          className="h-52 w-full object-cover"
        />
        <div className="space-y-3 p-5">
          <Badge tone={getTone(character.status)}>{character.status}</Badge>
          <div>
            <h3 className="font-display text-2xl font-bold text-app-text">
              {character.name}
            </h3>
            <p className="mt-1 text-sm text-app-muted">
              {character.species} · {character.gender}
            </p>
          </div>
          <p className="text-sm leading-6 text-app-muted">
            Ultima ubicacion: {character.location.name}
          </p>
        </div>
      </Card>
    </Link>
  )
}
