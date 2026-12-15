import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'

interface ProgressBarProps {
  completed: number
  total: number
  percentage: number
  onReset?: () => void
}

export function ProgressBar({
  completed,
  total,
  percentage,
  onReset,
}: ProgressBarProps) {
  const isComplete = total > 0 && completed >= total
  const clampedPercentage = Math.min(100, Math.max(0, percentage))

  const handleReset = () => {
    if (!onReset) return
    const confirmed = window.confirm(
      '¿Seguro que quieres reiniciar tu progreso en la guía?',
    )
    if (confirmed) {
      onReset()
    }
  }

  return (
    <div className="w-full max-w-xs">
      <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-muted">
        <span>Progreso de la guía</span>
        {isComplete ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-mint/15 px-2.5 py-0.5 font-bold text-emerald-700">
            ¡Ruta completada! 🎉
          </span>
        ) : (
          <span>
            {completed} de {total} temas
          </span>
        )}
      </div>

      <div
        className="h-2.5 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-valuenow={clampedPercentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Progreso de la guía: ${completed} de ${total} temas completados`}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet via-sky to-mint"
          initial={false}
          animate={{ width: `${clampedPercentage}%` }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {completed > 0 && onReset && (
        <div className="mt-2 flex justify-end">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reiniciar
          </button>
        </div>
      )}
    </div>
  )
}
