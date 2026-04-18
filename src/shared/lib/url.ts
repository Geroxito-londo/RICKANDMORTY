export function buildSearchParams(
  params: Record<string, number | string | undefined>,
) {
  const searchParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === '' || value === 1) return
    searchParams.set(key, String(value))
  })

  const query = searchParams.toString()
  return query ? `?${query}` : ''
}

export function getIdsFromUrls(urls: string[]) {
  return [...new Set(urls.map((url) => Number(url.split('/').pop())).filter(Boolean))]
}
