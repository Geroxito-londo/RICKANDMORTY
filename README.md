# Rick & Morty Explorer

Aplicacion web construida con la API publica de Rick and Morty y organizada con una arquitectura limpia por modulos.

Referencias usadas:
- [Rick and Morty API Docs](https://rickandmortyapi.com/documentation)
- [Proyecto guia Pok-Dex](https://github.com/southwest-cesde-classes/Pok-Dex)

## Stack

- React 19
- TypeScript 5 con `strict: true`
- Zod
- TanStack Query v5
- TanStack Router
- nuqs
- Tailwind CSS
- Framer Motion

## Decisiones arquitectonicas

- La app se divide por feature modules: `characters`, `locations` y `episodes`.
- Cada recurso tiene sus propios `schemas`, `services`, `hooks`, `components` y `pages`.
- La UI nunca llama `fetch` directo. El flujo siempre es `service -> hook -> component`.
- Toda respuesta de la API pasa por Zod antes de llegar al estado de React Query.
- Los filtros viven en la URL con `nuqs`, asi que se pueden compartir y conservar al recargar.
- El design-system sigue Atomic Design con carpetas `atoms`, `molecules`, `organisms`, `templates` y `pages`.
- El tema light/dark usa tokens CSS, no colores hardcodeados dentro de los componentes.
- Los detalles usan endpoints multiples para cubrir `/character/[1,2,3]`, `/location/[1,2,3]` y `/episode/[1,2,3]`.

## Mapa de rutas

- `/`
- `/characters`
- `/characters/$characterId`
- `/locations`
- `/locations/$locationId`
- `/episodes`
- `/episodes/$episodeId`

## Cobertura de API

- Characters:
  `/character`, `/character/:id`, `/character/[1,2,3]`
- Locations:
  `/location`, `/location/:id`, `/location/[1,2,3]`
- Episodes:
  `/episode`, `/episode/:id`, `/episode/[1,2,3]`

## Filtros implementados

- Characters: `name`, `status`, `species`, `type`, `gender`
- Locations: `name`, `type`, `dimension`
- Episodes: `name`, `episode`

## Estructura

```text
src/
  app/
  design-system/
    atoms/
    molecules/
    organisms/
    templates/
    pages/
  modules/
    characters/
    locations/
    episodes/
  shared/
```

## Como correr el proyecto

```bash
pnpm install
pnpm dev
```

Comandos utiles:

```bash
pnpm build
pnpm lint
```

## Notas de calidad

- Sin `useEffect` para llamadas a la API
- Sin prop drilling para el tema
- Archivos de codigo divididos y mantenidos pequenos
- Loading, empty state, error state y retry en los listados y detalles
- Navegacion por teclado y botones con `aria-label` donde aplica
