import {
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
} from '@tanstack/react-router'
import { NotFoundPage } from './pages/NotFoundPage'
import {
  characterSearchSchema,
} from '../modules/characters/search'
import { episodeSearchSchema } from '../modules/episodes/search'
import { locationSearchSchema } from '../modules/locations/search'
import { RootLayout } from './layout/RootLayout'

const rootRoute = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: lazyRouteComponent(
    () => import('../design-system/pages/HomePage'),
    'HomePage',
  ),
})

const charactersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/characters',
  validateSearch: characterSearchSchema,
  component: lazyRouteComponent(
    () => import('../modules/characters/pages/CharactersPage'),
    'CharactersPage',
  ),
})

const characterDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/characters/$characterId',
  component: lazyRouteComponent(
    () => import('../modules/characters/pages/CharacterDetailPage'),
    'CharacterDetailPage',
  ),
})

const locationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/locations',
  validateSearch: locationSearchSchema,
  component: lazyRouteComponent(
    () => import('../modules/locations/pages/LocationsPage'),
    'LocationsPage',
  ),
})

const locationDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/locations/$locationId',
  component: lazyRouteComponent(
    () => import('../modules/locations/pages/LocationDetailPage'),
    'LocationDetailPage',
  ),
})

const episodesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/episodes',
  validateSearch: episodeSearchSchema,
  component: lazyRouteComponent(
    () => import('../modules/episodes/pages/EpisodesPage'),
    'EpisodesPage',
  ),
})

const episodeDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/episodes/$episodeId',
  component: lazyRouteComponent(
    () => import('../modules/episodes/pages/EpisodeDetailPage'),
    'EpisodeDetailPage',
  ),
})

const routeTree = rootRoute.addChildren([
  homeRoute,
  charactersRoute,
  characterDetailRoute,
  locationsRoute,
  locationDetailRoute,
  episodesRoute,
  episodeDetailRoute,
])

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
