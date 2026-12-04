import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Button } from '../common/Button'
import { ReadingDisclaimer } from '../common/ReadingDisclaimer'

interface QuestionFormProps {
  question: string
  onQuestionChange: (q: string) => void
  onDraw: () => void
  title: string
  description: string
  placeholder: string
  buttonText: string
  buttonIcon: ReactNode
  buttonVariant?: 'gold' | 'gradient' | 'primary'
  buttonClassName?: string
  accentColor?: string
  borderColor?: string
  glowColor?: string
}

/** Būrimo klausimo forma: antraštė, aprašymas, klausimo laukas ir traukimo mygtukas. */
export function SpreadQuestionForm({
  question,
  onQuestionChange,
  onDraw,
  title,
  description,
  placeholder,
  buttonText,
  buttonIcon,
  buttonVariant = 'gold',
  buttonClassName,
  accentColor = 'text-amber-200',
  borderColor = 'border-purple-500/30',
  glowColor = 'rgba(147, 51, 234, 0.3)',
}: QuestionFormProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full flex items-center justify-center"
    >
      <div className="max-w-2xl w-full" style={{ margin: '0 auto' }}>
        <div
          className={`bg-gray-800/50 border-2 ${borderColor} rounded-xl shadow-lg`}
          style={{ padding: 'clamp(1.25rem, 4vw, 3rem)', marginBottom: '2rem', boxShadow: `0 0 40px ${glowColor}`, textAlign: 'center' }}
        >
          <h2
            className={`font-cinzel font-semibold ${accentColor} whitespace-nowrap`}
            style={{ fontSize: 'clamp(1.1rem, 4.5vw, 1.875rem)', marginBottom: 'clamp(1rem, 3vw, 2rem)', textAlign: 'center' }}
          >
            {title}
          </h2>
          <p
            className="text-gray-400"
            style={{ fontSize: 'clamp(0.85rem, 2.5vw, 1.125rem)', lineHeight: '1.6', marginBottom: 'clamp(1rem, 3vw, 2rem)', textAlign: 'center' }}
          >
            {description}
          </p>
          <textarea
            value={question}
            onChange={(e) => onQuestionChange(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-gray-900/50 border-2 border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 transition-colors resize-none"
            rows={4}
            style={{
              marginBottom: 'clamp(1rem, 3vw, 2rem)',
              padding: 'clamp(0.75rem, 2vw, 1.5rem)',
              fontSize: 'clamp(0.9rem, 2.5vw, 1.2rem)',
              textAlign: 'left',
            }}
          />
          <motion.div
            whileHover={{ scale: question.trim() ? 1.05 : 1 }}
            whileTap={{ scale: question.trim() ? 0.95 : 1 }}
          >
            <Button
              onClick={onDraw}
              disabled={!question.trim()}
              variant={buttonVariant}
              size="xl"
              className={buttonClassName}
            >
              {buttonIcon}
              {buttonText}
            </Button>
          </motion.div>
          <ReadingDisclaimer />
        </div>
      </div>
    </motion.div>
  )
}
