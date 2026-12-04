interface AettFiltersProps {
  aetts: string[]
  filterAett: string | null
  onChange: (aett: string | null) => void
}

/** Runų filtravimo pagal Aett mygtukai */
export function AettFilters({ aetts, filterAett, onChange }: AettFiltersProps) {
  return (
    <div style={{ marginBottom: '3rem' }}>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => onChange(null)}
          className={`px-5 py-2.5 rounded-lg text-base font-medium transition-colors shadow-lg ${
            filterAett === null
              ? 'bg-purple-800/30 text-amber-300 border-2 border-amber-600/50'
              : 'bg-gray-800/50 text-gray-400 border-2 border-gray-700 hover:border-amber-600/30'
          }`}
          style={{ boxShadow: filterAett === null ? '0 0 20px rgba(217, 119, 6, 0.3)' : 'none' }}
        >
          Visos
        </button>
        {aetts.map(aett => (
          <button
            key={aett}
            onClick={() => onChange(aett)}
            className={`px-5 py-2.5 rounded-lg text-base font-medium transition-colors shadow-lg ${
              filterAett === aett
                ? 'bg-purple-800/30 text-amber-300 border-2 border-amber-600/50'
                : 'bg-gray-800/50 text-gray-400 border-2 border-gray-700 hover:border-amber-600/30'
            }`}
            style={{ boxShadow: filterAett === aett ? '0 0 20px rgba(217, 119, 6, 0.3)' : 'none' }}
          >
            {aett} Aett
          </button>
        ))}
      </div>
    </div>
  )
}
