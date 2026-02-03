import { useState } from 'react'
import { useParams, Link, NavLink } from 'react-router-dom'
import { PosterGrid } from '../PosterGrid'
import Pagination from '../Pagination'
import { useFetchPosters } from '../../hooks/useFetchPosters'

const ITEMS_PER_PAGE = 9

type Poster = {
  id: number
  name: string
  slug: string
  image?: string
  price?: number
  stock?: number
}

const GENRE_LINKS = [
  { slug: '', label: 'Alle' },
  { slug: 'action', label: 'Action' },
  { slug: 'adventure', label: 'Adventure' },
  { slug: 'agent-007', label: 'Agent 007' },
  { slug: 'boerne-familiefilm', label: 'Børne - Familiefilm' },
  { slug: 'danske-film', label: 'Danske film' },
  { slug: 'dokumentar', label: 'Dokumentar' },
  { slug: 'drama', label: 'Drama' },
  { slug: 'film-programmer', label: 'Film Programmer' },
  { slug: 'gysere', label: 'Gysere' },
  { slug: 'karatefilm', label: 'Karatefilm' },
  { slug: 'komedie', label: 'Komedie' },
  { slug: 'krigsfilm', label: 'Krigsfilm' },
  { slug: 'krimi-thriller', label: 'Krimi - Thriller' },
  { slug: 'marvel-dc-comics', label: 'Marvel - DC Comics' },
  { slug: 'musik', label: 'Musik' },
  { slug: 'romantik', label: 'Romantik' },
  { slug: 'science-fiction', label: 'Science fiction' },
  { slug: 'store-filmplakater', label: 'Store Filmplakater' },
  { slug: 'thriller', label: 'Thriller' },
  { slug: 'vintage', label: 'Vintage' },
  { slug: 'walt-disney', label: 'Walt Disney - Pixar' },
  { slug: 'western', label: 'Western' }
]

function PosterCard({ poster, onAddToCart }: { poster: Poster; onAddToCart: (poster: Poster) => void }) {
  const price = (poster.price ?? 0).toLocaleString('da-DK', { minimumFractionDigits: 2 })

  return (
    <article className="flex h-full flex-col bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden">
      <div className="aspect-[3/4] w-full flex-shrink-0 overflow-hidden bg-gray-200 flex items-center justify-center">
        {poster.image
          ? <img src={poster.image} alt={`${poster.name} plakat`} className="h-full w-full object-cover" />
          : <span className="text-gray-400 text-sm">Ingen billede</span>
        }
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4 min-h-[140px]">
        <h3 className="text-base font-semibold text-gray-900 line-clamp-2 min-h-[2.5rem]">{poster.name}</h3>
        <p className="text-sm font-medium text-gray-700">Kr. {price}</p>
        {poster.stock && poster.stock > 0 ? (
          <button
            type="button"
            className="mt-auto inline-flex items-center justify-center rounded-md bg-line px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-text hover:text-input transition-colors"
            onClick={() => onAddToCart(poster)}
          >
            Læg i kurv
          </button>
        ) : <p className="text-red-500">Udsolgt</p>}
        <p className={poster.stock && poster.stock > 0 ? 'text-green-500' : 'text-red-500'}>  
          {poster.stock && poster.stock > 0 ? `På lager: ${poster.stock}` : 'Udsolgt'}
        </p>
        <NavLink to={`/details/${poster.slug}`}>Read More</NavLink>
      </div>
    </article>
  )
}

function addPosterToCart(poster: Poster) {
  const token = localStorage.getItem('access_token')
  if (!token) return
  fetch('/cart', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ poster_id: poster.id, quantity: 1 }),
  })
}

export default function Plakater() {
  const { genre } = useParams<{ genre: string }>()
  const [currentPage, setCurrentPage] = useState(1)
  const url = genre
    ? `/posters/list_by_genre/${genre}?attributes=id,name,image,slug,price,stock&limit=100`
    : `/posters?attributes=id,name,image,slug,price,stock&limit=100`
  const { data: posters, isLoading, error } = useFetchPosters<Poster>({ url })

  const totalPages = posters ? Math.ceil(posters.length / ITEMS_PER_PAGE) : 0
  const paginatedPosters = posters
    ? posters.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)
    : []

  return (
    <>
      <div className="flex flex-col lg:flex-row min-h-[60vh]">
        <aside className="w-full lg:w-48 flex-shrink-0 border-b lg:border-b-0 lg:border-r border-gray-200 px-6 py-6">
          <nav>
            <h2 className="text-sm font-semibold text-gray-700 mb-2">Genre</h2>
            <ul className="space-y-1 list-none m-0 p-0">
              {GENRE_LINKS.map((g) => (
                <li key={g.slug || 'alle'}>
                  <Link
                    to={g.slug ? `/plakater/list_by_genre/${g.slug}` : '/plakater'}
                    className={`block text-sm py-1 ${(!genre && !g.slug) || genre === g.slug ? 'text-text font-medium' : 'text-gray-600 hover:text-text'}`}
                  >
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <main className="flex-1 px-6 py-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Plakater</h2>
          <PosterGrid
            items={paginatedPosters}
            renderItem={(poster) => <PosterCard poster={poster} onAddToCart={addPosterToCart} />}
            keyExtractor={(p) => p.id}
            isLoading={isLoading}
            error={error}
            emptyMessage="Ingen plakater fundet."
            gridClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </main>
      </div>
    </>
  )
}
