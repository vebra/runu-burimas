import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { Divination } from '../../types/database'
import { EmptyDivinations } from '../common/EmptyState'
import { getDivinationLabel } from './profileData'

interface RecentDivinationsProps {
  divinations: Divination[]
}

/** Penkių paskutinių būrimų sąrašas arba tuščia būsena, kai būrimų dar nėra */
export function RecentDivinations({ divinations }: RecentDivinationsProps) {
  if (divinations.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-gray-800/50 border border-gray-700 rounded-xl"
        style={{ marginBottom: '57px' }}
      >
        <EmptyDivinations />
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="bg-gray-800/50 border border-gray-700 rounded-xl"
      style={{ padding: '1.5rem', marginBottom: '57px' }}
    >
      <div className="flex items-center justify-between" style={{ marginBottom: '1rem' }}>
        <h3 className="text-lg font-cinzel font-semibold text-white">
          Paskutiniai Būrimai
        </h3>
        <Link
          to="/istorija"
          className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
        >
          Visa istorija →
        </Link>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {divinations.slice(0, 5).map((div) => (
          <div
            key={div.id}
            className="flex items-center justify-between py-2 border-b border-gray-700 last:border-0"
          >
            <div>
              <span className="text-white">
                {getDivinationLabel(div.divination_type)}
              </span>
              {div.question && (
                <p className="text-gray-500 text-sm truncate max-w-xs">
                  "{div.question}"
                </p>
              )}
            </div>
            <span className="text-gray-500 text-sm">
              {new Date(div.created_at).toLocaleDateString('lt-LT')}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
