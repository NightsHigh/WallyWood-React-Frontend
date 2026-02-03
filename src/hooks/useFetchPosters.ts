import { useEffect, useState } from 'react'

export function useFetchPosters<T = unknown>({ url }: { url: string }) {
  const [data, setData] = useState<T[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  async function loadPosters() {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error(`Kunne ikke hente: ${response.status}`)
      }

      const json = await response.json()

      if (!Array.isArray(json)) {
        throw new Error('Uventet svar fra serveren')
      }

      setData(json as T[])
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Noget gik galt'))
      setData([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadPosters()
  }, [url])

  return { data, isLoading, error, refetch: loadPosters }
}

export function useFetchPoster<T = unknown>({ slug }: { slug: string | undefined }) {
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  async function loadPoster() {
    if (!slug) {
      setIsLoading(false)
      setData(null)
      return
    }
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetch(`/posters/${slug}`)
      if (!response.ok) {
        throw new Error(`Kunne ikke hente: ${response.status}`)
      }
      const json = await response.json()
      const poster = Array.isArray(json) ? json[0] : json
      setData(poster as T)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Noget gik galt'))
      setData(null)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadPoster()
  }, [slug])

  return { data, isLoading, error, refetch: loadPoster }
}
