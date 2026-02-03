import { useFetchCartLines, type CartLine } from '../../hooks/useFetchCartLines'
import { PosterGrid } from '../PosterGrid'

function CartItemCard({
  cartLine,
  onRemove,
  onUpdateQuantity,
}: {
  cartLine: CartLine
  onRemove: (id: number) => void
  onUpdateQuantity: (cartLine: CartLine, newQuantity: number) => void
}) {
  const pricePerItem = (cartLine.poster.price ?? 0).toLocaleString('da-DK', { minimumFractionDigits: 2 })
  const totalPrice = ((cartLine.poster.price ?? 0) * cartLine.quantity).toLocaleString('da-DK', { minimumFractionDigits: 2 })

  return (
    <article className="flex h-full flex-col bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden">
      <div className="aspect-[3/4] w-full flex-shrink-0 overflow-hidden bg-gray-200 flex items-center justify-center">
        {cartLine.poster.image ? (
          <img
            src={cartLine.poster.image}
            alt={`${cartLine.poster.name} plakat`}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-gray-400 text-sm">Ingen billede</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4 min-h-[140px]">
        <h3 className="text-base font-semibold text-gray-900 line-clamp-2 min-h-[2.5rem]">
          {cartLine.poster.name}
        </h3>
        <p className="text-sm font-medium text-gray-700">Kr. {pricePerItem} stk.</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="w-8 h-8 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 flex items-center justify-center text-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => onUpdateQuantity(cartLine, cartLine.quantity - 1)}
            disabled={cartLine.quantity <= 1}
          >
            −
          </button>
          <span className="text-sm font-medium text-gray-900 min-w-[1.5rem] text-center">
            {cartLine.quantity}
          </span>
          <button
            type="button"
            className="w-8 h-8 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 flex items-center justify-center text-lg font-medium"
            onClick={() => onUpdateQuantity(cartLine, cartLine.quantity + 1)}
          >
            +
          </button>
        </div>
        <p className="text-sm font-semibold text-gray-900">I alt: Kr. {totalPrice}</p>
        <button
          type="button"
          className="mt-auto text-sm text-red-600 hover:text-red-700"
          onClick={() => onRemove(cartLine.id)}
        >
          Fjern fra kurv
        </button>
      </div>
    </article>
  )
}

export default function Cart() {
  const { data: cartLines, isLoading, error, refetch } = useFetchCartLines('/cart')

  async function removeItem(id: number) {
    const token = localStorage.getItem('access_token')
    if (!token) return
    const response = await fetch(`/cart/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    if (response.ok) refetch()
  }

  async function updateItemQuantity(cartLine: CartLine, newQuantity: number) {
    const token = localStorage.getItem('access_token')
    if (!token) return
    if (newQuantity <= 0) {
      removeItem(cartLine.id)
      return
    }
    const response = await fetch('/cart', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ poster_id: cartLine.poster_id, quantity: newQuantity }),
    })
    if (response.ok) refetch()
  }

  if (isLoading) return <div className="p-6"><p>Henter kurv...</p></div>
  if (error) return <div className="p-6"><p className="text-red-600">{error.message}</p></div>

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Kurv</h1>
      <PosterGrid
        items={cartLines ?? []}
        renderItem={(cartLine) => (
          <CartItemCard
            cartLine={cartLine}
            onRemove={removeItem}
            onUpdateQuantity={updateItemQuantity}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        gridClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        emptyMessage="Kurven er tom."
      />
    </div>
  )
}