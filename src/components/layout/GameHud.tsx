import { motion } from 'framer-motion'
import { Compass, RotateCcw, Sparkles } from 'lucide-react'
import type { PlayerLevel } from '../../types/roadmap'

interface GameHudProps {
  level: PlayerLevel
  completedCount: number
  totalCount: number
  percentage: number
  totalXp: number
  onOpenMentor: () => void
  onResetProgress: () => void
}

export function GameHud({
  level,
  completedCount,
  totalCount,
  percentage,
  totalXp,
  onOpenMentor,
  onResetProgress,
}: GameHudProps) {
  const clampedPercentage = Math.min(100, Math.max(0, percentage))

  const handleReset = () => {
    const confirmed = window.confirm(
      '¿Seguro que quieres reiniciar todo tu progreso y XP del mapa?',
    )
    if (confirmed) {
      onResetProgress()
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1020]/80 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Logo + Rank Badge */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet to-sky text-base font-extrabold text-white shadow-md shadow-violet/30">
              R
            </span>
            <span className="font-display text-base font-bold tracking-tight">
              RUTA<span className="text-violet-300">CODE</span>
            </span>
          </div>

          <span className="hidden h-5 w-px bg-white/10 sm:block" aria-hidden="true" />

          <div className="inline-flex items-center gap-1.5 rounded-full border border-violet/35 bg-violet/15 px-3 py-1 text-xs font-bold text-violet-200">
            <span aria-hidden="true">{level.emoji}</span>
            <span>
              Nivel {level.number} · {level.title}
            </span>
          </div>
        </div>

        {/* Center: Compact glowing progress bar + XP */}
        <div className="order-3 flex w-full items-center gap-3 md:order-2 md:w-auto md:min-w-[270px] lg:min-w-[320px]">
          <div className="flex-1">
            <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
              <span className="text-slate-300">
                {completedCount}/{totalCount} misiones
              </span>
              <span className="inline-flex items-center gap-1 text-amber-300">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {totalXp} XP
              </span>
            </div>
            <div
              className="h-2 overflow-hidden rounded-full bg-white/10"
              role="progressbar"
              aria-valuenow={clampedPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Progreso: ${completedCount} de ${totalCount} misiones completadas`}
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-violet via-sky to-mint shadow-[0_0_12px_rgba(75,156,245,0.65)]"
                initial={false}
                animate={{ width: `${clampedPercentage}%` }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </div>

        {/* Right: Mentor Guide + Discreet Reset */}
        <div className="order-2 flex items-center gap-2 md:order-3">
          <button
            type="button"
            onClick={onOpenMentor}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-slate-200 transition hover:border-sky/50 hover:bg-white/10 hover:text-white"
          >
            <Compass className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <span>Guía Mentor</span>
          </button>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              title="Reiniciar progreso"
              aria-label="Reiniciar progreso"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition hover:border-rose-400/40 hover:bg-rose-500/15 hover:text-rose-200"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
