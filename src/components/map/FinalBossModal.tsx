import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, PenLine, Sparkles, Trophy, X } from 'lucide-react'
import type { PlayerLevel } from '../../types/roadmap'
import { fireCompletionConfetti } from '../../utils/confetti'

interface FinalBossModalProps {
  isOpen: boolean
  onClose: () => void
  completedCount: number
  totalCount: number
  totalXp: number
  level: PlayerLevel
  selectedProject: string
  projectIdea: string
  onSelectProject: (projectTitle: string) => void
  onSaveIdea: (idea: string) => void
}

const FINAL_BOSS_OPTIONS = [
  {
    id: 'trivia-aventura',
    emoji: '🎮',
    title: 'Mini-Juego de Trivia o Aventura en Python',
    description:
      'Usa variables, listas, bucles e if/else para crear tu propia historia interactiva o juego de preguntas.',
  },
  {
    id: 'bot-tematico',
    emoji: '🤖',
    title: 'Bot Temático en Consola',
    description:
      'Un asistente en Python sobre tu videojuego, deporte, serie o tema favorito que responde y recomienda.',
  },
  {
    id: 'codigo-mas-ia',
    emoji: '🎨',
    title: 'Proyecto Creativo Código + IA',
    description:
      'Combina tu código en Python con arte, personajes o música creada con herramientas de IA.',
  },
] as const

export function FinalBossModal({
  isOpen,
  onClose,
  completedCount,
  totalCount,
  totalXp,
  level,
  selectedProject,
  projectIdea,
  onSelectProject,
  onSaveIdea,
}: FinalBossModalProps) {
  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  const allCompleted = totalCount > 0 && completedCount >= totalCount
  const remainingCount = Math.max(0, totalCount - completedCount)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060913]/80 p-3 backdrop-blur-md sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="final-boss-title"
        >
          <motion.div
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-amber-300/30 bg-[#11182B]/95 text-white shadow-[0_25px_80px_rgba(251,191,36,0.2)] backdrop-blur-2xl"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 bg-gradient-to-r from-amber-500/15 via-violet/15 to-transparent px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3.5">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-amber-300/45 bg-amber-400/20 text-amber-300 shadow-lg shadow-amber-400/20">
                  <Trophy className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[.2em] text-amber-300">
                    Portal Final · Ruta Code
                  </p>
                  <h2
                    id="final-boss-title"
                    className="mt-0.5 text-lg font-bold text-white sm:text-xl"
                  >
                    Proyecto Jefe Final 🏆
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar portal jefe final"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="custom-scrollbar flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Journey Summary */}
              <div className="grid grid-cols-3 gap-2.5 rounded-2xl border border-white/10 bg-white/[.04] p-3.5 text-center">
                <div>
                  <p className="text-[11px] font-semibold text-slate-400">
                    Misiones
                  </p>
                  <p className="mt-0.5 text-base font-extrabold text-white">
                    {completedCount}/{totalCount}
                  </p>
                </div>
                <div className="border-x border-white/10">
                  <p className="text-[11px] font-semibold text-slate-400">
                    Experiencia
                  </p>
                  <p className="mt-0.5 text-base font-extrabold text-amber-300">
                    {totalXp} XP
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-400">
                    Rango actual
                  </p>
                  <p className="mt-0.5 truncate text-sm font-extrabold text-emerald-300">
                    {level.emoji} {level.title}
                  </p>
                </div>
              </div>

              {/* Status Banner */}
              <div
                className={`rounded-2xl border px-4 py-3 text-xs font-semibold leading-5 ${
                  allCompleted
                    ? 'border-mint/45 bg-mint/15 text-emerald-200'
                    : 'border-amber-300/30 bg-amber-400/10 text-amber-100'
                }`}
              >
                {allCompleted
                  ? '🎉 ¡Increíble! Completaste las 12 misiones de Ruta Code. Ahora elige tu proyecto final y celebra tu logro.'
                  : `🚀 Te faltan ${remainingCount} ${remainingCount === 1 ? 'misión' : 'misiones'} para llegar al 100%, ¡pero ya puedes explorar y elegir tu meta final desde hoy!`}
              </div>

              {/* 3 Project Options */}
              <div>
                <p className="mb-3 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[.16em] text-violet-300">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Elige tu Proyecto Jefe Final
                </p>

                <div className="grid gap-3 sm:grid-cols-3">
                  {FINAL_BOSS_OPTIONS.map((option) => {
                    const isSelected = selectedProject === option.title

                    return (
                      <motion.button
                        key={option.id}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => onSelectProject(option.title)}
                        aria-pressed={isSelected}
                        className={`relative flex cursor-pointer flex-col rounded-2xl border p-4 text-left transition ${
                          isSelected
                            ? 'border-amber-300 bg-amber-400/15 shadow-[0_0_24px_rgba(251,191,36,0.25)]'
                            : 'border-white/10 bg-white/[.04] hover:border-white/25 hover:bg-white/[.08]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-2xl" aria-hidden="true">
                            {option.emoji}
                          </span>
                          {isSelected && (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-300 text-ink">
                              <Check
                                className="h-3.5 w-3.5 stroke-[3]"
                                aria-hidden="true"
                              />
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2.5 text-xs font-bold leading-snug text-white">
                          {option.title}
                        </h3>
                        <p className="mt-1.5 text-[11px] leading-4 text-slate-300">
                          {option.description}
                        </p>
                      </motion.button>
                    )
                  })}
                </div>
              </div>

              {/* Project Idea Input */}
              <div className="rounded-2xl border border-white/15 bg-white/[.05] p-4">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="final-boss-idea"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[.16em] text-mint"
                  >
                    <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                    Tu idea del Proyecto Final
                  </label>
                  {projectIdea.trim().length > 0 && (
                    <span className="text-[11px] font-semibold text-slate-400">
                      Guardado automático ✓
                    </span>
                  )}
                </div>

                <textarea
                  id="final-boss-idea"
                  rows={3}
                  value={projectIdea}
                  onChange={(event) => onSaveIdea(event.target.value)}
                  placeholder="Cuéntame de qué tratará tu proyecto final, cómo se llamará o qué superpoder tendrá..."
                  className="custom-scrollbar mt-2.5 w-full resize-none rounded-xl border border-white/15 bg-[#0B1020]/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-300 focus:ring-2 focus:ring-amber-300/25"
                />
              </div>

              {/* Celebration CTA */}
              <div className="flex justify-center pt-1">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => fireCompletionConfetti()}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-violet to-mint px-6 py-4 text-base font-extrabold text-white shadow-xl shadow-amber-400/20 transition hover:brightness-110 sm:w-auto sm:min-w-[300px]"
                >
                  ¡Celebrar mi Ruta Code! 🏆
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
