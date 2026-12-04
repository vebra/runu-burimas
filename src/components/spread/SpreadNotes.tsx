import { BookOpen, Save } from 'lucide-react'
import { Button } from '../common/Button'

interface NotesSectionProps {
  notes: string
  onNotesChange: (n: string) => void
  onSave: () => void
  disabled: boolean
  loading: boolean
  title?: string
  description?: string
  placeholder?: string
  borderColor?: string
  glowColor?: string
  iconColor?: string
  focusColor?: string
}

/** Būrimo dienoraščio blokas: užrašų laukas ir išsaugojimo mygtukas. */
export function SpreadNotes({
  notes,
  onNotesChange,
  onSave,
  disabled,
  loading,
  title = 'Dienoraštis',
  description = 'Užrašykite savo mintis, įžvalgas ar pastebėjimus apie šį būrimą.',
  placeholder = 'Kaip šis būrimas atspindi mano situaciją? Kokius veiksmus turiu atlikti?',
  borderColor = 'border-amber-600/30',
  glowColor = 'rgba(217, 119, 6, 0.2)',
  iconColor = 'text-amber-400',
  focusColor = 'focus:border-amber-500 focus:ring-amber-500/50',
}: NotesSectionProps) {
  return (
    <div
      className={`bg-gray-800/50 border-2 ${borderColor} rounded-xl shadow-lg`}
      style={{ padding: 'clamp(1.25rem, 3vw, 2rem)', boxShadow: `0 0 30px ${glowColor}` }}
    >
      <div className="flex items-center gap-2" style={{ marginBottom: '1rem' }}>
        <BookOpen className={`w-5 h-5 ${iconColor}`} />
        <h3 className="text-lg sm:text-xl font-cinzel font-semibold text-amber-200">
          {title}
        </h3>
      </div>
      <p className="text-gray-400 text-xs sm:text-sm" style={{ marginBottom: '0.75rem' }}>
        {description}
      </p>
      <textarea
        value={notes}
        onChange={(e) => onNotesChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-gray-900/50 border-2 border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none ${focusColor} transition-colors resize-none text-sm sm:text-base shadow-lg`}
        style={{
          height: '160px',
          padding: 'clamp(0.75rem, 2vw, 1.5rem)',
          boxShadow: '0 0 20px rgba(107, 114, 128, 0.2)',
        }}
      />
      <Button
        onClick={onSave}
        disabled={disabled}
        loading={loading}
        variant="secondary"
        size="lg"
        className="mt-4 sm:mt-6"
      >
        <Save className="w-5 h-5 md:w-6 md:h-6" />
        Išsaugoti Dienoraštį
      </Button>
    </div>
  )
}
