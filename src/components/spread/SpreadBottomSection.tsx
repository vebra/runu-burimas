import { type ComponentProps } from 'react'
import { RotateCcw, Loader2 } from 'lucide-react'
import { Button } from '../common/Button'
import { AIInterpretation } from '../common/AIInterpretation'
import { SpreadNotes } from './SpreadNotes'

interface SpreadBottomSectionProps {
  interpretation: string | null
  aiLoading: boolean
  aiError: string | null
  onRequestAI: () => void
  notes: string
  onNotesChange: (n: string) => void
  onSaveNotes: () => void
  notesDisabled: boolean
  savingNotes: boolean
  saving: boolean
  onReset: () => void
  notesProps?: Partial<ComponentProps<typeof SpreadNotes>>
}

/** Būrimo apatinė dalis: AI interpretacija, dienoraštis, naujo būrimo mygtukas ir saugojimo būsena. */
export function SpreadBottomSection({
  interpretation,
  aiLoading,
  aiError,
  onRequestAI,
  notes,
  onNotesChange,
  onSaveNotes,
  notesDisabled,
  savingNotes,
  saving,
  onReset,
  notesProps,
}: SpreadBottomSectionProps) {
  return (
    <>
      <AIInterpretation
        interpretation={interpretation}
        loading={aiLoading}
        error={aiError}
        onRequestInterpretation={onRequestAI}
        onRetry={onRequestAI}
      />

      <SpreadNotes
        notes={notes}
        onNotesChange={onNotesChange}
        onSave={onSaveNotes}
        disabled={notesDisabled}
        loading={savingNotes}
        {...notesProps}
      />

      <div className="flex justify-center pt-6 sm:pt-8">
        <Button onClick={onReset} variant="ghost" size="lg">
          <RotateCcw className="w-5 h-5 md:w-6 md:h-6" />
          Naujas būrimas
        </Button>
      </div>

      {saving && (
        <p className="text-center text-gray-500 text-base sm:text-lg">
          <Loader2 className="w-5 h-5 animate-spin inline mr-2" />
          Išsaugoma...
        </p>
      )}
    </>
  )
}
