import { z } from 'zod'

const API_URL = 'https://rickandmortyapi.com/api'

type PageResult<Item> = {
  info: {
    count: number
    pages: number
    next: string | null
    prev: string | null
  }
  results: Item[]
}

export class ApiError extends Error {
  readonly status: number

  constructor(
    message: string,
    status: number,
  ) {
    super(message)
    this.status = status
  }
}

export async function request<Resource extends z.ZodTypeAny>(
  path: string,
  schema: Resource,
  signal?: AbortSignal,
) {
  const response = await fetch(`${API_URL}${path}`, { signal })

  if (!response.ok) {
    let message = 'No se pudo cargar la información.'

    try {
      const payload = (await response.json()) as { error?: string }
      if (payload.error) message = payload.error
    } catch {
      message = response.statusText || message
    }

    throw new ApiError(message, response.status)
  }

  return schema.parse(await response.json())
}

export function createEmptyPageResult<Item>(): PageResult<Item> {
  return {
    info: {
      count: 0,
      pages: 0,
      next: null,
      prev: null,
    },
    results: [],
  }
}
