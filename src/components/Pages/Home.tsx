import parse from 'html-react-parser'
import { Link } from 'react-router-dom'
import { PosterGrid } from '../PosterGrid'
import { useFetchPosters } from '../../hooks/useFetchPosters'

type Poster = {
  id: number
  name: string
  slug?: string
  image?: string
  price?: number
  stock?: number
  description?: string
  genres?: { id: number; title: string; slug?: string }[]
}

function PosterCard({ poster }: { poster: Poster }) {
  const genreText = poster.genres?.map((g) => g.title).join(', ') || 'Action, SciFi'
  return (
    <article className="flex flex-row bg-content rounded-md shadow-sm border border-line p-5 gap-5">
      <div className="w-28 sm:w-32 md:w-36 flex-shrink-0 aspect-[3/4] rounded-sm overflow-hidden bg-line">
        {poster.image && (
          <img src={poster.image} alt={`${poster.name} plakat`} className="h-full w-full object-cover" />
        )}
      </div>
      <div className="flex flex-col justify-between gap-3 min-w-0 flex-1">
        <div>
          <h3 className="text-lg font-bold text-label mb-2">{poster.name}</h3>
          <div className="text-sm leading-relaxed text-label max-h-24 overflow-hidden [&_p]:mb-1 [&_p:last-child]:mb-0">
            {poster.description ? parse(poster.description) : null}
          </div>
          <p className="text-sm text-label mt-2">Genre: {genreText}</p>
        </div>
        <Link
          to="/plakater"
          className="inline-flex items-center justify-center rounded-md bg-line px-4 py-2 text-sm font-semibold text-button-text hover:bg-text hover:text-input transition-colors w-fit"
        >
          Læs mere
        </Link>
      </div>
    </article>
  )
}

const POSTERS_URL = '/posters?sort_key=random&limit=2&attributes=id,name,description,image,slug'

export default function HomePage() {
  const { data: posters, isLoading, error } = useFetchPosters<Poster>({ url: POSTERS_URL })

  return (
    <section className="px-6 sm:px-8 lg:px-10 py-8 mt-8">
      <h2 className="text-2xl sm:text-3xl font-bold text-text mb-6">
        Sidste nyt...
      </h2>
      <PosterGrid
        items={posters ?? []}
        renderItem={(poster) => <PosterCard poster={poster} />}
        keyExtractor={(p) => String(p.id)}
        isLoading={isLoading}
        error={error}
        emptyMessage="Ingen plakater kunne hentes lige nu."
        gridClassName="grid gap-8 md:grid-cols-2"
      />
    </section>
  )
}