import { useEffect, useMemo, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BookOpen,
  Check,
  Compass,
  Download,
  PlayCircle,
  Trophy,
  Upload,
  X,
} from 'lucide-react'
import { GameHud } from './components/layout/GameHud'
import { FinalBossModal } from './components/map/FinalBossModal'
import { MissionDeckModal } from './components/map/MissionDeckModal'
import { RoadmapMap } from './components/map/RoadmapMap'
import { SpaceBackground3D } from './components/three/SpaceBackground3D'
import { MENTOR_TIPS, MISSION_NODES } from './data/roadmapData'
import { useProgress } from './hooks/useProgress'
import type { MissionNode } from './types/roadmap'

type MentorTab = 'tips' | 'answers'

export function App() {
  const {
    completedIds,
    isCompleted,
    toggleMission,
    isVideoWatched,
    toggleVideoWatched,
    isWeekCompleted,
    toggleWeekCompleted,
    answers,
    saveAnswer,
    getAnswer,
    completedCount,
    totalCount,
    percentage,
    totalXp,
    level,
    resetProgress,
    exportProgress,
    importProgress,
  } = useProgress(MISSION_NODES)

  const [selectedNode, setSelectedNode] = useState<MissionNode | null>(null)
  const [finalBossOpen, setFinalBossOpen] = useState(false)
  const [mentorOpen, setMentorOpen] = useState(false)
  const [mentorTab, setMentorTab] = useState<MentorTab>('tips')
  const [backupFeedback, setBackupFeedback] = useState<{
    ok: boolean
    message: string
  } | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const handleExportBackup = () => {
    exportProgress()
    setBackupFeedback({
      ok: true,
      message: 'Respaldo descargado (rutacode-progreso-elias.json) ✓',
    })
  }

  const handleImportFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : ''
      const result = importProgress(content)
      setBackupFeedback(result)
    }
    reader.onerror = () => {
      setBackupFeedback({
        ok: false,
        message: 'No se pudo leer el archivo seleccionado.',
      })
    }
    reader.readAsText(file)
  }

  const finalBossProject = getAnswer('jefe-final-proyecto').trim()
  const finalBossIdea = getAnswer('jefe-final-idea').trim()
  const hasFinalBossEntry =
    finalBossProject.length > 0 || finalBossIdea.length > 0

  useEffect(() => {
    if (!mentorOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMentorOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mentorOpen])

  const answeredNodes = useMemo(
    () =>
      MISSION_NODES.filter((node) => {
        const standardText = (answers[node.id] ?? '').trim()
        const hasWeeklyActivity = Boolean(
          node.weeklyAssessments?.some((a) => {
            const key = `${node.id}-w${a.week}`
            return (answers[key] ?? '').trim().length > 0 || isWeekCompleted(key)
          }),
        )
        const watchedCount =
          node.submodules?.filter((v) => isVideoWatched(v.id)).length ?? 0
        return (
          standardText.length > 0 ||
          hasWeeklyActivity ||
          watchedCount > 0 ||
          isCompleted(node.id)
        )
      }),
    [answers, isVideoWatched, isWeekCompleted, isCompleted],
  )

  return (
    <div className="relative min-h-screen text-white">
      <SpaceBackground3D />

      <GameHud
        level={level}
        completedCount={completedCount}
        totalCount={totalCount}
        percentage={percentage}
        totalXp={totalXp}
        onOpenMentor={() => setMentorOpen(true)}
        onResetProgress={resetProgress}
      />

      <main className="relative z-10 pb-10 pt-6">
        {/* Compact single-line header + world legend */}
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Tu mapa de misiones
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet/35 bg-violet/15 px-3 py-1 text-violet-200 backdrop-blur-md">
              <span
                className="h-2 w-2 rounded-full bg-violet-300"
                aria-hidden="true"
              />
              Mundo 1: Fundamentos
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky/35 bg-sky/15 px-3 py-1 text-sky-200 backdrop-blur-md">
              <span
                className="h-2 w-2 rounded-full bg-sky-300"
                aria-hidden="true"
              />
              Mundo 2: Era IA
            </span>
          </div>
        </div>

        <RoadmapMap
          nodes={MISSION_NODES}
          completedIds={completedIds}
          onSelectNode={setSelectedNode}
          onSelectFinalBoss={() => setFinalBossOpen(true)}
        />
      </main>

      {/* Interactive 3-Slide Mission Modal */}
      <MissionDeckModal
        node={selectedNode}
        isCompleted={selectedNode ? isCompleted(selectedNode.id) : false}
        onClose={() => setSelectedNode(null)}
        onToggleComplete={toggleMission}
        isVideoWatched={isVideoWatched}
        onToggleVideoWatched={toggleVideoWatched}
        isWeekCompleted={isWeekCompleted}
        onToggleWeekCompleted={toggleWeekCompleted}
        getAnswer={getAnswer}
        onSaveAnswer={saveAnswer}
      />

      {/* Interactive Final Boss Modal */}
      <FinalBossModal
        isOpen={finalBossOpen}
        onClose={() => setFinalBossOpen(false)}
        completedCount={completedCount}
        totalCount={totalCount}
        totalXp={totalXp}
        level={level}
        selectedProject={getAnswer('jefe-final-proyecto')}
        projectIdea={getAnswer('jefe-final-idea')}
        onSelectProject={(project) =>
          saveAnswer('jefe-final-proyecto', project)
        }
        onSaveIdea={(idea) => saveAnswer('jefe-final-idea', idea)}
      />

      {/* Discreet 2-Tab Mentor Guide Drawer */}
      <AnimatePresence>
        {mentorOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-end bg-[#060913]/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMentorOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mentor-drawer-title"
          >
            <motion.aside
              className="flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#11182B]/95 p-6 text-white shadow-2xl backdrop-blur-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[.18em] text-sky-300">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    Modo Mentor
                  </p>
                  <h2
                    id="mentor-drawer-title"
                    className="mt-1 text-xl font-bold text-white"
                  >
                    Guía y seguimiento
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setMentorOpen(false)}
                  aria-label="Cerrar guía mentor"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* 2 Tabs */}
              <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-white/[.04] p-1">
                <button
                  type="button"
                  onClick={() => setMentorTab('tips')}
                  className={`cursor-pointer rounded-xl px-3 py-2 text-xs font-bold transition ${
                    mentorTab === 'tips'
                      ? 'bg-violet text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Consejos
                </button>
                <button
                  type="button"
                  onClick={() => setMentorTab('answers')}
                  className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
                    mentorTab === 'answers'
                      ? 'bg-violet text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>Respuestas de Elías</span>
                  {answeredNodes.length + (hasFinalBossEntry ? 1 : 0) > 0 && (
                    <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
                      {answeredNodes.length + (hasFinalBossEntry ? 1 : 0)}
                    </span>
                  )}
                </button>
              </div>

              {/* Tab Body */}
              <div className="custom-scrollbar mt-4 flex-1 overflow-y-auto pr-1">
                {mentorTab === 'tips' ? (
                  <div className="space-y-3">
                    <p className="text-xs leading-5 text-slate-300">
                      El mentor no da todas las respuestas: acompaña el proceso,
                      despierta preguntas y deja espacio para experimentar.
                    </p>
                    {MENTOR_TIPS.map((tip) => (
                      <div
                        key={tip.title}
                        className="rounded-2xl border border-white/10 bg-white/[.05] p-4"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-xl" aria-hidden="true">
                            {tip.emoji}
                          </span>
                          <h3 className="text-sm font-bold text-white">
                            {tip.title}
                          </h3>
                        </div>
                        <p className="mt-1.5 text-xs leading-5 text-slate-300">
                          {tip.description}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : answeredNodes.length === 0 && !hasFinalBossEntry ? (
                  <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[.02] p-6 text-center">
                    <BookOpen
                      className="h-8 w-8 text-slate-500"
                      aria-hidden="true"
                    />
                    <p className="mt-3 text-sm font-bold text-white">
                      Aún no hay registros en la bitácora
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Cuando Elías marque videos vistos o escriba sus respuestas
                      en las misiones, podrás revisar todo aquí.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {hasFinalBossEntry && (
                      <div className="rounded-2xl border border-amber-300/35 bg-amber-400/10 p-4">
                        <div className="flex items-center gap-2 text-xs font-extrabold text-amber-200">
                          <Trophy className="h-4 w-4" aria-hidden="true" />
                          <span>Proyecto Jefe Final 🏆</span>
                        </div>
                        {finalBossProject && (
                          <p className="mt-2 text-xs font-bold text-white">
                            Opción elegida: {finalBossProject}
                          </p>
                        )}
                        {finalBossIdea && (
                          <div className="mt-2 rounded-xl border border-white/10 bg-[#0B1020]/80 p-3 text-xs leading-5 text-slate-200">
                            &ldquo;{finalBossIdea}&rdquo;
                          </div>
                        )}
                      </div>
                    )}
                    {answeredNodes.map((node) => {
                      const written = (answers[node.id] ?? '').trim()
                      const totalSub = node.submodules?.length ?? 0
                      const watchedSub =
                        node.submodules?.filter((v) => isVideoWatched(v.id))
                          .length ?? 0
                      const done = isCompleted(node.id)
                      const hasWeekly = Boolean(node.weeklyAssessments?.length)

                      return (
                        <div
                          key={node.id}
                          className="rounded-2xl border border-white/10 bg-white/[.05] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-bold text-white">
                              {node.emoji} {node.number} · {node.title}
                            </p>
                            {done && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-mint/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                                <Check
                                  className="h-3 w-3 stroke-[3]"
                                  aria-hidden="true"
                                />
                                Lograda
                              </span>
                            )}
                          </div>

                          {totalSub > 0 && (
                            <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-sky-300">
                              <PlayCircle
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              Videos vistos: {watchedSub}/{totalSub}
                            </p>
                          )}

                          {hasWeekly && node.weeklyAssessments ? (
                            <div className="mt-2.5 space-y-2">
                              {node.weeklyAssessments.map((assessment) => {
                                const weekKey = `${node.id}-w${assessment.week}`
                                const weekText = (answers[weekKey] ?? '').trim()
                                const weekDone = isWeekCompleted(weekKey)

                                if (!weekText && !weekDone) return null

                                return (
                                  <div
                                    key={weekKey}
                                    className="rounded-xl border border-white/10 bg-[#0B1020]/80 p-3"
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-violet-300">
                                        Semana {assessment.week}
                                      </span>
                                      {weekDone && (
                                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300">
                                          <Check
                                            className="h-3 w-3 stroke-[3]"
                                            aria-hidden="true"
                                          />
                                          Evaluada
                                        </span>
                                      )}
                                    </div>
                                    {weekText ? (
                                      <p className="mt-1 text-xs leading-5 text-slate-200">
                                        &ldquo;{weekText}&rdquo;
                                      </p>
                                    ) : (
                                      <p className="mt-1 text-[11px] italic text-slate-400">
                                        Sin respuesta escrita todavía.
                                      </p>
                                    )}
                                  </div>
                                )
                              })}
                            </div>
                          ) : written ? (
                            <div className="mt-2.5 rounded-xl border border-white/10 bg-[#0B1020]/80 p-3 text-xs leading-5 text-slate-200">
                              &ldquo;{written}&rdquo;
                            </div>
                          ) : (
                            <p className="mt-2 text-[11px] italic text-slate-400">
                              Sin respuesta escrita todavía.
                            </p>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Progress Backup Footer (Export / Import JSON) */}
              <div className="mt-4 border-t border-white/10 pt-4">
                <p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-slate-300">
                  Respaldo de Progreso
                </p>

                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleExportBackup}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[.06] px-3 py-2 text-xs font-bold text-white transition hover:border-sky/50 hover:bg-white/10"
                  >
                    <Download className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    <span>Exportar (.json)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[.06] px-3 py-2 text-xs font-bold text-white transition hover:border-mint/50 hover:bg-white/10"
                  >
                    <Upload className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                    <span>Importar (.json)</span>
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json"
                    onChange={handleImportFile}
                    className="hidden"
                  />
                </div>

                {backupFeedback && (
                  <p
                    className={`mt-2.5 rounded-xl px-3 py-2 text-[11px] font-semibold ${
                      backupFeedback.ok
                        ? 'border border-mint/40 bg-mint/15 text-emerald-200'
                        : 'border border-rose-400/50 bg-rose-500/15 text-rose-200'
                    }`}
                  >
                    {backupFeedback.message}
                  </p>
                )}

                <p className="mt-3 text-[11px] text-slate-500">
                  Guía educativa para principiantes · 11 a 13 años
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
