export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}) {
  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-center gap-4 py-6">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="px-4 py-2 rounded-md bg-line text-gray-900 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-text hover:text-input transition-colors"
      >
        Forrige
      </button>
      <span className="text-sm text-gray-700">
        Side {currentPage} af {totalPages}
      </span>
      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="px-4 py-2 rounded-md bg-line text-gray-900 font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-text hover:text-input transition-colors"
      >
        Næste
      </button>
    </div>
  )
}