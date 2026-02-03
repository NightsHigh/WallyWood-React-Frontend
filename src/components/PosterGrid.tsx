import type { ReactNode } from 'react'

export function PosterGrid<Item>({
  items,
  renderItem,
  keyExtractor,
  isLoading = false,
  error = null,
  emptyMessage = 'Ingen plakater fundet.',
  gridClassName = 'grid gap-8 md:grid-cols-2',
}: {
  items: Item[]
  renderItem: (item: Item) => ReactNode
  keyExtractor: (item: Item) => string | number
  isLoading?: boolean
  error?: Error | null
  emptyMessage?: string
  gridClassName?: string
}) {
  if (isLoading) return <p className="text-gray-600">Henter plakater...</p>
  if (error) return <p className="text-red-600">{error.message}</p>
  if (items.length === 0) return <p className="text-sm text-gray-600">{emptyMessage}</p>

  return (
    <ul className={`${gridClassName} list-none m-0 p-0`}>
      {items.map((item) => (
        <li key={keyExtractor(item)} className="flex">{renderItem(item)}</li>
      ))}
    </ul>
  )
}
