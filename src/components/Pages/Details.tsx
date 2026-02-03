import { useParams } from 'react-router-dom'
import { useFetchPoster } from '../../hooks/useFetchPosters'
import Footer from '../Footer'

const FOOTER_PROPS = { address: 'Øster Uttrupvej 1', cvr: '12345678', mail: 'info@plakatshoppen.dk' }

type PosterProps = {
  id?: number
  image?: string
  name: string
  description?: string
  price?: number
  stock?: number
  slug?: string
}

export default function Details() {
  const { slug } = useParams<{ slug: string }>()
  const { data: poster, isLoading, error } = useFetchPoster<PosterProps>({ slug })

  if (isLoading) return <p className="text-gray-600">Henter plakat...</p>
  if (error) return <p className="text-red-600">{error.message}</p>
  if (!poster) return <p className="text-gray-600">Plakat ikke fundet.</p>

  const price = (poster.price ?? 0).toLocaleString('da-DK', { minimumFractionDigits: 2 })

  return (
    <div className="px-6 py-8">
      <article className="flex flex-col md:flex-row gap-6">
        <div className="flex-shrink-0 w-full md:w-80 aspect-[3/4] bg-gray-200 rounded-md overflow-hidden">
          {poster.image ? (
            <img src={poster.image} alt={poster.name} className="h-full w-full object-cover" />
          ) : (
            <span className="flex items-center justify-center h-full text-gray-400 text-sm">Ingen billede</span>
          )}
        </div>
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{poster.name}</h1>
          {poster.description && (
            <p className="text-gray-700 dark:text-gray-300">{poster.description}</p>
          )}
          <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">Kr. {price}</p>
          <p className={poster.stock && poster.stock > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-500'}>
            {poster.stock && poster.stock > 0 ? `På lager: ${poster.stock}` : 'Udsolgt'}
          </p>
        </div>
      </article>
      <Footer {...FOOTER_PROPS} />
    </div>
  )
}
