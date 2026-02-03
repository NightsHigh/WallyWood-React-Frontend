import { useEffect, useState } from 'react'

export type CartLine = {
  id: number
  poster_id: number
  quantity: number
  poster: { id: number; name: string; image: string; price: number }
}

export function useFetchCartLines(url: string) {
  const [data, setData] = useState<CartLine[] | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  async function loadCart() {
    const token = localStorage.getItem('access_token')
    if (!token) {
      setError(new Error('Log ind for at se din kurv'))
      setData([])
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) {
        throw new Error(`Kunne ikke hente: ${response.status}`)
      }

      const json = await response.json()
      setData((Array.isArray(json) ? json : []) as CartLine[])
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Noget gik galt'))
      setData([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadCart()
  }, [url])

  return { data, isLoading, error, refetch: loadCart }
}
