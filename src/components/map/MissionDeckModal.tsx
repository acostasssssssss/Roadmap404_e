import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  PenLine,
  Play,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react'
import type {
  ActionMode,
  MissionNode,
  SubmoduleVideo,
} from '../../types/roadmap'

interface MissionDeckModalProps {
  node: MissionNode | null
  isCompleted: boolean
  onClose: () => void
  onToggleComplete: (id: string) => void
  isVideoWatched: (videoId: string) => boolean
  onToggleVideoWatched: (videoId: string) => void
  isWeekCompleted: (weekKey: string) => boolean
  onToggleWeekCompleted: (weekKey: string) => void
  getAnswer: (key: string) => string
  onSaveAnswer: (key: string, text: string) => void
}

const ACTION_MODE_META: Record<
  ActionMode,
  { label: string; badgeClass: string }
> = {
  watch: {
    label: '👀 Solo ver y entender',
    badgeClass: 'border-sky/40 bg-sky/15 text-sky-200',
  },
  code: {
    label: '💻 Ver y programar en VS Code',
    badgeClass: 'border-mint/45 bg-mint/15 text-emerald-200',
  },
  play: {
    label: '🎮 Juega y experimenta',
    badgeClass: 'border-violet/45 bg-violet/20 text-violet-200',
  },
}

const SLIDE_TABS = [
  { id: 0, label: '1. Idea Visual' },
  { id: 1, label: '2. Plan y Videos' },
  { id: 2, label: '3. Quiz y Reto' },
] as const

const MIN_ANSWER_LENGTH = 12

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 44 : -44,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -44 : 44,
    opacity: 0,
  }),
}

export function MissionDeckModal({
  node,
  isCompleted,
  onClose,
  onToggleComplete,
  isVideoWatched,
  onToggleVideoWatched,
  isWeekCompleted,
  onToggleWeekCompleted,
  getAnswer,
  onSaveAnswer,
}: MissionDeckModalProps) {
  const [slideIndex, setSlideIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [activeWeek, setActiveWeek] = useState<number>(1)
  const [activeDay, setActiveDay] = useState<number>(1)
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null)
  const [selectedQuizOptions, setSelectedQuizOptions] = useState<
    Record<string, number>
  >({})
  const [showMinLengthHint, setShowMinLengthHint] = useState(false)

  // Reset local modal state whenever a different mission opens
  useEffect(() => {
    if (node) {
      setSlideIndex(0)
      setDirection(1)
      const firstSub = node.submodules?.[0]
      setActiveWeek(firstSub?.week ?? 1)
      setActiveDay(firstSub?.day ?? 1)
      setActiveVideoId(firstSub?.id ?? null)
      setSelectedQuizOptions({})
      setShowMinLengthHint(false)
    }
  }, [node?.id])

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(SLIDE_TABS.length - 1, nextIndex))
      if (clamped === slideIndex) return
      setDirection(clamped > slideIndex ? 1 : -1)
      setSlideIndex(clamped)
      setShowMinLengthHint(false)
    },
    [slideIndex],
  )

  const handleNext = useCallback(() => {
    goToSlide(slideIndex + 1)
  }, [goToSlide, slideIndex])

  const handlePrev = useCallback(() => {
    goToSlide(slideIndex - 1)
  }, [goToSlide, slideIndex])

  // Keyboard navigation (ignoring arrows while typing in textarea) + body scroll lock
  useEffect(() => {
    if (!node) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const isTyping =
        target?.tagName === 'TEXTAREA' || target?.tagName === 'INPUT'

      if (event.key === 'Escape') {
        onClose()
      } else if (!isTyping && event.key === 'ArrowRight') {
        handleNext()
      } else if (!isTyping && event.key === 'ArrowLeft') {
        handlePrev()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [node, onClose, handleNext, handlePrev])

  const hasWeeks = useMemo(
    () => Boolean(node?.submodules?.some((v) => v.week !== undefined)),
    [node?.submodules],
  )

  const hasWeeklyAssessments = Boolean(
    node?.weeklyAssessments && node.weeklyAssessments.length > 0,
  )

  // Group submodules by week (for multi-week modules)
  const weekGroups = useMemo(() => {
    if (!node?.submodules?.length || !hasWeeks) return []
    const map = new Map<
      number,
      { week: number; weekLabel: string; videos: SubmoduleVideo[] }
    >()
    for (const vid of node.submodules) {
      const weekNum = vid.week ?? 1
      const existing = map.get(weekNum)
      if (existing) {
        existing.videos.push(vid)
      } else {
        map.set(weekNum, {
          week: weekNum,
          weekLabel: vid.weekLabel ?? `Semana ${weekNum}`,
          videos: [vid],
        })
      }
    }
    return Array.from(map.values()).sort((a, b) => a.week - b.week)
  }, [node?.submodules, hasWeeks])

  // Group submodules by day (for day-only modules like 01-03)
  const dayGroups = useMemo(() => {
    if (!node?.submodules?.length) return []
    const map = new Map<
      number,
      { day: number; dayLabel: string; videos: SubmoduleVideo[] }
    >()
    for (const vid of node.submodules) {
      const existing = map.get(vid.day)
      if (existing) {
        existing.videos.push(vid)
      } else {
        map.set(vid.day, {
          day: vid.day,
          dayLabel: vid.dayLabel,
          videos: [vid],
        })
      }
    }
    return Array.from(map.values()).sort((a, b) => a.day - b.day)
  }, [node?.submodules])

  const activeWeekGroup = useMemo(() => {
    if (weekGroups.length === 0) return null
    return weekGroups.find((g) => g.week === activeWeek) ?? weekGroups[0]
  }, [weekGroups, activeWeek])

  const activeDayGroup = useMemo(() => {
    if (dayGroups.length === 0) return null
    return dayGroups.find((g) => g.day === activeDay) ?? dayGroups[0]
  }, [dayGroups, activeDay])

  const activeSubmodule = useMemo(() => {
    if (!node?.submodules?.length) return null
    return (
      node.submodules.find((v) => v.id === activeVideoId) ??
      (hasWeeks ? activeWeekGroup?.videos[0] : activeDayGroup?.videos[0]) ??
      node.submodules[0]
    )
  }, [node?.submodules, activeVideoId, hasWeeks, activeWeekGroup, activeDayGroup])

  const activeWeeklyAssessment = useMemo(() => {
    if (!node?.weeklyAssessments?.length) return null
    return (
      node.weeklyAssessments.find((a) => a.week === activeWeek) ??
      node.weeklyAssessments[0]
    )
  }, [node?.weeklyAssessments, activeWeek])

  const completedWeeksCount = useMemo(() => {
    if (!node?.weeklyAssessments?.length) return 0
    return node.weeklyAssessments.filter((a) =>
      isWeekCompleted(`${node.id}-w${a.week}`),
    ).length
  }, [node?.id, node?.weeklyAssessments, isWeekCompleted])

  const allWeeksEvaluated = Boolean(
    node?.weeklyAssessments?.length &&
      completedWeeksCount >= node.weeklyAssessments.length,
  )

  const handleSelectWeek = useCallback(
    (weekNumber: number) => {
      setActiveWeek(weekNumber)
      setShowMinLengthHint(false)
      const group = weekGroups.find((g) => g.week === weekNumber)
      if (group?.videos[0]) {
        setActiveVideoId(group.videos[0].id)
      }
    },
    [weekGroups],
  )

  const handleSelectDay = useCallback(
    (dayNumber: number) => {
      setActiveDay(dayNumber)
      const group = dayGroups.find((g) => g.day === dayNumber)
      if (group?.videos[0]) {
        setActiveVideoId(group.videos[0].id)
      }
    },
    [dayGroups],
  )

  const watchedInMissionCount = useMemo(() => {
    if (!node?.submodules?.length) return 0
    return node.submodules.filter((v) => isVideoWatched(v.id)).length
  }, [node?.submodules, isVideoWatched])

  const videoProgressPercentage = useMemo(() => {
    const total = node?.submodules?.length ?? 0
    if (total === 0) return 0
    return Math.round((watchedInMissionCount / total) * 100)
  }, [node?.submodules?.length, watchedInMissionCount])

  // Current answer key & text (per-week or per-module)
  const currentAnswerKey =
    node && hasWeeklyAssessments && activeWeeklyAssessment
      ? `${node.id}-w${activeWeeklyAssessment.week}`
      : (node?.id ?? '')

  const currentAnswer = currentAnswerKey ? getAnswer(currentAnswerKey) : ''
  const trimmedAnswerLength = currentAnswer.trim().length
  const hasEnoughAnswer = trimmedAnswerLength >= MIN_ANSWER_LENGTH

  const currentWeekDone =
    hasWeeklyAssessments && currentAnswerKey
      ? isWeekCompleted(currentAnswerKey)
      : false

  const handleCompleteWeekClick = () => {
    if (!currentAnswerKey) return
    if (!currentWeekDone && !hasEnoughAnswer) {
      setShowMinLengthHint(true)
      return
    }
    setShowMinLengthHint(false)
    onToggleWeekCompleted(currentAnswerKey)
  }

  const handleCompleteMissionClick = () => {
    if (!node) return
    if (!hasWeeklyAssessments && !isCompleted && !hasEnoughAnswer) {
      setShowMinLengthHint(true)
      return
    }
    setShowMinLengthHint(false)
    onToggleComplete(node.id)
  }

  const getYoutubeUrl = (
    type: 'short' | 'video',
    youtubeId?: string,
    query?: string,
  ) => {
    if (youtubeId) {
      return type === 'short'
        ? `https://www.youtube.com/shorts/${youtubeId}`
        : `https://www.youtube.com/watch?v=${youtubeId}`
    }
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(query ?? '')}`
  }

  const currentQuiz =
    hasWeeklyAssessments && activeWeeklyAssessment
      ? activeWeeklyAssessment.quiz
      : (node?.quiz ?? [])

  const currentReflectionPrompt =
    hasWeeklyAssessments && activeWeeklyAssessment
      ? activeWeeklyAssessment.reflectionPrompt
      : (node?.reflectionPrompt ?? node?.miniChallenge ?? '')

  const quizKeyPrefix =
    hasWeeklyAssessments && activeWeeklyAssessment
      ? `w${activeWeeklyAssessment.week}`
      : 'main'

  return (
    <AnimatePresence>
      {node && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060913]/80 p-3 backdrop-blur-md sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="mission-modal-title"
        >
          <motion.div
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#11182B]/95 text-white shadow-2xl backdrop-blur-2xl"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Fixed Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="rounded-full bg-violet/20 px-2.5 py-0.5 text-violet-200">
                    Misión {node.number} · Mundo {node.phase}
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-amber-300">
                    +{node.xp} XP
                  </span>
                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-mint/20 px-2.5 py-0.5 text-emerald-300">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                      Completada
                    </span>
                  )}
                </div>
                <h2
                  id="mission-modal-title"
                  className="truncate text-lg font-bold text-white sm:text-xl"
                >
                  {node.emoji} {node.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar misión"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Fixed 3-Step Tabs */}
            <div className="grid shrink-0 grid-cols-3 gap-2 border-b border-white/10 bg-white/[.02] px-5 py-2.5 sm:px-6">
              {SLIDE_TABS.map((tab) => {
                const active = slideIndex === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => goToSlide(tab.id)}
                    className={`cursor-pointer rounded-xl px-2 py-2 text-xs font-bold transition ${
                      active
                        ? 'bg-violet text-white shadow-md shadow-violet/30'
                        : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {/* Scrollable Body with Custom Sleek Scrollbar */}
            <div className="custom-scrollbar flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`${node.id}-slide-${slideIndex}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  drag={slideIndex < 2 ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.16}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -55) {
                      handleNext()
                    } else if (info.offset.x > 55) {
                      handlePrev()
                    }
                  }}
                >
                  {/* ===================================================
                      SLIDE 1 — Idea Visual (compact, fits cleanly)
                     =================================================== */}
                  {slideIndex === 0 && (
                    <div className="space-y-4">
                      <div className="relative h-44 overflow-hidden rounded-2xl border border-white/15 sm:h-52">
                        <img
                          src={node.imageUrl}
                          alt={node.title}
                          className="h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-[#0B1020]/55 to-transparent"
                        />
                        <div className="absolute inset-x-4 bottom-4 flex items-end gap-3.5">
                          <div className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl border border-white/20 bg-white/10 text-3xl backdrop-blur-md">
                            {node.emoji}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
                              Idea clave
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">
                              {node.subtitle}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-3">
                        {node.highlights.map((item) => (
                          <div
                            key={item.label}
                            className="rounded-2xl border border-white/10 bg-white/[.05] p-3.5"
                          >
                            <div className="text-2xl" aria-hidden="true">
                              {item.emoji}
                            </div>
                            <h3 className="mt-1.5 text-sm font-bold text-white">
                              {item.label}
                            </h3>
                            <p className="mt-1 text-xs leading-5 text-slate-300">
                              {item.caption}
                            </p>
                          </div>
                        ))}
                      </div>

                      {node.submodules && node.submodules.length > 0 && (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-sky/25 bg-sky/10 px-4 py-2.5 text-xs">
                          <div className="inline-flex items-center gap-2 font-bold text-sky-200">
                            <CalendarDays
                              className="h-4 w-4 text-sky-300"
                              aria-hidden="true"
                            />
                            <span>
                              {hasWeeks
                                ? `Plan sugerido: ${weekGroups.length} ${weekGroups.length === 1 ? 'semana' : 'semanas'} · ${node.submodules.length} videos`
                                : `Plan sugerido: ${dayGroups.length} ${dayGroups.length === 1 ? 'día' : 'días'} · ${node.submodules.length} videos cortos`}
                            </span>
                          </div>
                          <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-semibold text-emerald-300">
                            {watchedInMissionCount}/{node.submodules.length} vistos
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* ===================================================
                      SLIDE 2 — Plan por Semanas/Días y Videos
                     =================================================== */}
                  {slideIndex === 1 && (
                    <div>
                      {node.submodules &&
                      node.submodules.length > 0 &&
                      activeSubmodule &&
                      activeDayGroup ? (
                        <div className="space-y-4">
                          {/* Mini Video Progress Bar + Pacing Banner */}
                          <div className="rounded-2xl border border-white/10 bg-white/[.04] px-4 py-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <span className="font-semibold text-emerald-200">
                                No tienes que ver todo hoy: avanza un día a la
                                vez 🌱
                              </span>
                              <span className="font-bold text-slate-200">
                                Progreso de videos: {watchedInMissionCount}/
                                {node.submodules.length} vistos
                              </span>
                            </div>
                            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                              <motion.div
                                className="h-full rounded-full bg-gradient-to-r from-violet via-sky to-mint"
                                initial={false}
                                animate={{
                                  width: `${videoProgressPercentage}%`,
                                }}
                                transition={{
                                  duration: 0.35,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                              />
                            </div>
                          </div>

                          {/* Clickable Week Pills (hasWeeks) OR Day Pills (01-03) */}
                          <div className="flex flex-wrap items-center gap-2">
                            {hasWeeks
                              ? weekGroups.map((group) => {
                                  const isSelectedWeek =
                                    group.week === activeWeekGroup?.week
                                  const allWeekWatched = group.videos.every(
                                    (v) => isVideoWatched(v.id),
                                  )

                                  return (
                                    <button
                                      key={group.week}
                                      type="button"
                                      onClick={() =>
                                        handleSelectWeek(group.week)
                                      }
                                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                                        isSelectedWeek
                                          ? 'border-violet-300 bg-violet text-white shadow-md shadow-violet/30'
                                          : allWeekWatched
                                            ? 'border-mint/45 bg-mint/15 text-emerald-200 hover:bg-mint/25'
                                            : 'border-white/15 bg-white/[.05] text-slate-300 hover:border-white/30 hover:text-white'
                                      }`}
                                    >
                                      <span>Semana {group.week}</span>
                                      {allWeekWatched && (
                                        <Check
                                          className="h-3.5 w-3.5 stroke-[3] text-mint"
                                          aria-hidden="true"
                                        />
                                      )}
                                    </button>
                                  )
                                })
                              : dayGroups.map((group) => {
                                  const isSelectedDay =
                                    group.day === activeDayGroup.day
                                  const allDayWatched = group.videos.every(
                                    (v) => isVideoWatched(v.id),
                                  )

                                  return (
                                    <button
                                      key={group.day}
                                      type="button"
                                      onClick={() => handleSelectDay(group.day)}
                                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                                        isSelectedDay
                                          ? 'border-violet-300 bg-violet text-white shadow-md shadow-violet/30'
                                          : allDayWatched
                                            ? 'border-mint/45 bg-mint/15 text-emerald-200 hover:bg-mint/25'
                                            : 'border-white/15 bg-white/[.05] text-slate-300 hover:border-white/30 hover:text-white'
                                      }`}
                                    >
                                      <span>Día {group.day}</span>
                                      {allDayWatched && (
                                        <Check
                                          className="h-3.5 w-3.5 stroke-[3] text-mint"
                                          aria-hidden="true"
                                        />
                                      )}
                                    </button>
                                  )
                                })}
                          </div>

                          {/* 2-column Filtered Playlist + Active Player */}
                          <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
                            {/* Left: Videos for the selected week (or day) */}
                            <div className="space-y-2.5">
                              <p className="text-[11px] font-extrabold uppercase tracking-wider text-violet-300">
                                {hasWeeks
                                  ? activeWeekGroup?.weekLabel
                                  : activeDayGroup.dayLabel}
                              </p>

                              <div className="space-y-2">
                                {(hasWeeks
                                  ? (activeWeekGroup?.videos ?? [])
                                  : activeDayGroup.videos
                                ).map((vid) => {
                                  const isSelected =
                                    activeSubmodule.id === vid.id
                                  const watched = isVideoWatched(vid.id)
                                  const actionMeta = vid.actionMode
                                    ? ACTION_MODE_META[vid.actionMode]
                                    : null

                                  return (
                                    <div
                                      key={vid.id}
                                      className={`flex items-start justify-between gap-2 rounded-xl border p-2.5 transition ${
                                        isSelected
                                          ? 'border-violet/70 bg-violet/20 shadow-md shadow-violet/15'
                                          : 'border-white/10 bg-white/[.04] hover:border-white/25 hover:bg-white/[.08]'
                                      }`}
                                    >
                                      <button
                                        type="button"
                                        onClick={() => setActiveVideoId(vid.id)}
                                        className="flex min-w-0 flex-1 cursor-pointer items-start gap-2.5 text-left"
                                      >
                                        <span
                                          className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                                            isSelected
                                              ? 'bg-violet text-white'
                                              : 'bg-white/10 text-slate-300'
                                          }`}
                                        >
                                          <Play
                                            className="h-3 w-3 fill-current"
                                            aria-hidden="true"
                                          />
                                        </span>
                                        <div className="min-w-0">
                                          <div className="flex flex-wrap items-center gap-1.5">
                                            {hasWeeks && (
                                              <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-bold text-slate-200">
                                                {vid.dayLabel}
                                              </span>
                                            )}
                                            <span className="text-[10px] font-semibold text-slate-400">
                                              {vid.duration}
                                            </span>
                                          </div>
                                          <p className="mt-0.5 line-clamp-2 text-xs font-bold leading-snug text-white">
                                            {vid.title}
                                          </p>
                                          {actionMeta && (
                                            <span
                                              className={`mt-1.5 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${actionMeta.badgeClass}`}
                                            >
                                              {actionMeta.label}
                                            </span>
                                          )}
                                        </div>
                                      </button>

                                      <button
                                        type="button"
                                        onClick={() =>
                                          onToggleVideoWatched(vid.id)
                                        }
                                        aria-pressed={watched}
                                        className={`mt-0.5 shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                                          watched
                                            ? 'bg-mint text-ink'
                                            : 'border border-white/15 bg-white/5 text-slate-300 hover:border-mint/50 hover:text-white'
                                        }`}
                                      >
                                        {watched ? 'Visto ✓' : 'Marcar'}
                                      </button>
                                    </div>
                                  )
                                })}
                              </div>

                              {/* Direct button to evaluate the active week */}
                              {hasWeeklyAssessments && activeWeekGroup && (
                                <button
                                  type="button"
                                  onClick={() => goToSlide(2)}
                                  className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-mint/40 bg-mint/15 px-4 py-2.5 text-xs font-extrabold text-emerald-200 transition hover:bg-mint/25"
                                >
                                  <span>
                                    Evaluar Semana {activeWeekGroup.week}
                                  </span>
                                  <ArrowRight
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </button>
                              )}
                            </div>

                            {/* Right: Active Player + Action Badge + TipNote + Controls */}
                            <div className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/[.03] p-3.5">
                              {activeSubmodule.actionMode && (
                                <span
                                  className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-extrabold ${ACTION_MODE_META[activeSubmodule.actionMode].badgeClass}`}
                                >
                                  {
                                    ACTION_MODE_META[activeSubmodule.actionMode]
                                      .label
                                  }
                                </span>
                              )}

                              <div className="w-full text-center">
                                <p className="text-xs font-bold text-white">
                                  {activeSubmodule.title}
                                </p>
                                <p className="mt-0.5 text-[11px] text-slate-400">
                                  {activeSubmodule.weekLabel
                                    ? `${activeSubmodule.weekLabel} · ${activeSubmodule.dayLabel}`
                                    : activeSubmodule.dayLabel}{' '}
                                  · {activeSubmodule.duration}
                                </p>
                              </div>

                              {activeSubmodule.tipNote && (
                                <div className="w-full rounded-xl border border-amber-300/35 bg-amber-400/10 px-3 py-2 text-left text-[11px] leading-4 text-amber-100">
                                  <span className="font-bold">💡 Tip: </span>
                                  {activeSubmodule.tipNote}
                                </div>
                              )}

                              {activeSubmodule.type === 'short' ? (
                                <div className="mx-auto aspect-[9/16] max-h-[360px] w-full max-w-[205px] overflow-hidden rounded-2xl border-2 border-white/15 bg-black shadow-xl">
                                  <iframe
                                    key={activeSubmodule.youtubeId}
                                    className="h-full w-full"
                                    src={`https://www.youtube-nocookie.com/embed/${activeSubmodule.youtubeId}?rel=0&modestbranding=1`}
                                    title={activeSubmodule.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                  />
                                </div>
                              ) : (
                                <div className="aspect-video w-full overflow-hidden rounded-xl border border-white/15 bg-black shadow-xl">
                                  <iframe
                                    key={activeSubmodule.youtubeId}
                                    className="h-full w-full"
                                    src={`https://www.youtube-nocookie.com/embed/${activeSubmodule.youtubeId}?rel=0&modestbranding=1`}
                                    title={activeSubmodule.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                  />
                                </div>
                              )}

                              <div className="flex flex-wrap items-center justify-center gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onToggleVideoWatched(activeSubmodule.id)
                                  }
                                  aria-pressed={isVideoWatched(
                                    activeSubmodule.id,
                                  )}
                                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                                    isVideoWatched(activeSubmodule.id)
                                      ? 'bg-mint text-ink shadow-md shadow-mint/25'
                                      : 'border border-mint/40 bg-mint/15 text-emerald-200 hover:bg-mint/25'
                                  }`}
                                >
                                  <Check
                                    className="h-3.5 w-3.5 stroke-[3]"
                                    aria-hidden="true"
                                  />
                                  {isVideoWatched(activeSubmodule.id)
                                    ? 'Visto ✓'
                                    : 'Marcar como visto ✓'}
                                </button>

                                <a
                                  href={getYoutubeUrl(
                                    activeSubmodule.type,
                                    activeSubmodule.youtubeId,
                                  )}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
                                >
                                  Abrir en YouTube ↗
                                  <ExternalLink
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* Backward-compatible single video view (modules 08-11) */
                        <div className="flex flex-col items-center gap-4">
                          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                            <span className="inline-flex items-center gap-1 rounded-full border border-violet/35 bg-violet/20 px-3 py-1 font-bold text-violet-200">
                              <Play
                                className="h-3 w-3 fill-current"
                                aria-hidden="true"
                              />
                              {node.media.tag}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-semibold text-slate-300">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {node.media.duration}
                            </span>
                            <span className="font-semibold text-white">
                              {node.media.title}
                            </span>
                          </div>

                          {node.media.youtubeId ? (
                            node.media.type === 'short' ? (
                              <div className="mx-auto aspect-[9/16] max-h-[390px] w-full max-w-[225px] overflow-hidden rounded-2xl border-2 border-white/15 bg-black shadow-2xl">
                                <iframe
                                  className="h-full w-full"
                                  src={`https://www.youtube-nocookie.com/embed/${node.media.youtubeId}?rel=0&modestbranding=1`}
                                  title={node.media.title}
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                  allowFullScreen
                                />
                              </div>
                            ) : (
                              <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
                                <iframe
                                  className="h-full w-full"
                                  src={`https://www.youtube-nocookie.com/embed/${node.media.youtubeId}?rel=0&modestbranding=1`}
                                  title={node.media.title}
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                  allowFullScreen
                                />
                              </div>
                            )
                          ) : (
                            <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
                              Video disponible directamente en YouTube.
                            </div>
                          )}

                          <a
                            href={getYoutubeUrl(
                              node.media.type,
                              node.media.youtubeId,
                              node.media.searchQuery,
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
                          >
                            Abrir en YouTube ↗
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  {/* ===================================================
                      SLIDE 3 — Evaluación por Semana (o Estándar) + Logro
                     =================================================== */}
                  {slideIndex === 2 && (
                    <div className="space-y-5">
                      {/* Weekly Assessment Pills (synced with activeWeek) */}
                      {hasWeeklyAssessments && node.weeklyAssessments && (
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              {node.weeklyAssessments.map((assessment) => {
                                const isSelected =
                                  assessment.week ===
                                  activeWeeklyAssessment?.week
                                const weekDone = isWeekCompleted(
                                  `${node.id}-w${assessment.week}`,
                                )

                                return (
                                  <button
                                    key={assessment.week}
                                    type="button"
                                    onClick={() =>
                                      handleSelectWeek(assessment.week)
                                    }
                                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                                      isSelected
                                        ? 'border-violet-300 bg-violet text-white shadow-md shadow-violet/30'
                                        : weekDone
                                          ? 'border-mint/45 bg-mint/15 text-emerald-200 hover:bg-mint/25'
                                          : 'border-white/15 bg-white/[.05] text-slate-300 hover:border-white/30 hover:text-white'
                                    }`}
                                  >
                                    <span>Semana {assessment.week}</span>
                                    {weekDone && (
                                      <Check
                                        className="h-3.5 w-3.5 stroke-[3] text-mint"
                                        aria-hidden="true"
                                      />
                                    )}
                                  </button>
                                )
                              })}
                            </div>

                            <span className="text-xs font-bold text-emerald-300">
                              Semanas evaluadas: {completedWeeksCount} de{' '}
                              {node.weeklyAssessments.length}
                            </span>
                          </div>

                          {activeWeeklyAssessment && (
                            <p className="text-xs font-bold text-violet-200">
                              {activeWeeklyAssessment.weekLabel}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Interactive Quiz */}
                      {currentQuiz.length > 0 && (
                        <div className="space-y-3">
                          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[.18em] text-violet-300">
                            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                            {hasWeeklyAssessments && activeWeeklyAssessment
                              ? `Mini-Quiz · Semana ${activeWeeklyAssessment.week}`
                              : 'Mini-Quiz Rápido'}
                          </p>

                          <div className="grid gap-3 md:grid-cols-2">
                            {currentQuiz.map((q, qIndex) => {
                              const optionStateKey = `${quizKeyPrefix}-${qIndex}`
                              const picked = selectedQuizOptions[optionStateKey]
                              const hasPicked = picked !== undefined
                              const isCorrect = picked === q.correctIndex

                              return (
                                <div
                                  key={`${quizKeyPrefix}-${q.question}`}
                                  className="rounded-2xl border border-white/10 bg-white/[.04] p-4"
                                >
                                  <p className="text-xs font-bold leading-5 text-white">
                                    {qIndex + 1}. {q.question}
                                  </p>

                                  <div className="mt-3 space-y-2">
                                    {q.options.map((opt, optIndex) => {
                                      const isSelected = picked === optIndex
                                      const optionStyle = isSelected
                                        ? isCorrect
                                          ? 'border-mint bg-mint/15 text-emerald-200'
                                          : 'border-rose-400/70 bg-rose-500/15 text-rose-200'
                                        : 'border-white/10 bg-white/[.04] text-slate-200 hover:border-violet/50 hover:bg-white/10'

                                      return (
                                        <button
                                          key={opt}
                                          type="button"
                                          onClick={() =>
                                            setSelectedQuizOptions((prev) => ({
                                              ...prev,
                                              [optionStateKey]: optIndex,
                                            }))
                                          }
                                          className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${optionStyle}`}
                                        >
                                          <span>{opt}</span>
                                          {isSelected &&
                                            (isCorrect ? (
                                              <CheckCircle2
                                                className="h-4 w-4 shrink-0 text-mint"
                                                aria-hidden="true"
                                              />
                                            ) : (
                                              <XCircle
                                                className="h-4 w-4 shrink-0 text-rose-300"
                                                aria-hidden="true"
                                              />
                                            ))}
                                        </button>
                                      )
                                    })}
                                  </div>

                                  {hasPicked && (
                                    <p
                                      className={`mt-2.5 rounded-xl px-3 py-2 text-[11px] leading-4 ${
                                        isCorrect
                                          ? 'bg-mint/15 text-emerald-200'
                                          : 'bg-rose-500/15 text-rose-200'
                                      }`}
                                    >
                                      {isCorrect
                                        ? q.feedback
                                        : '¡Casi! Prueba con otra opción 💡'}
                                    </p>
                                  )}
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      )}

                      {/* Written Reflection Journal */}
                      <div className="rounded-2xl border border-white/15 bg-white/[.05] p-4 sm:p-5">
                        <div className="flex items-center justify-between gap-2">
                          <label
                            htmlFor={`reflection-${currentAnswerKey}`}
                            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[.16em] text-mint"
                          >
                            <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                            {hasWeeklyAssessments && activeWeeklyAssessment
                              ? `Bitácora · Semana ${activeWeeklyAssessment.week}`
                              : 'Tu Bitácora de Explorador'}
                          </label>
                          {trimmedAnswerLength > 0 && (
                            <span className="text-[11px] font-semibold text-slate-400">
                              Guardado automático ✓
                            </span>
                          )}
                        </div>

                        <p className="mt-2 text-sm font-semibold leading-6 text-white">
                          {currentReflectionPrompt}
                        </p>

                        <textarea
                          id={`reflection-${currentAnswerKey}`}
                          rows={3}
                          value={currentAnswer}
                          onChange={(event) => {
                            onSaveAnswer(currentAnswerKey, event.target.value)
                            if (
                              showMinLengthHint &&
                              event.target.value.trim().length >=
                                MIN_ANSWER_LENGTH
                            ) {
                              setShowMinLengthHint(false)
                            }
                          }}
                          placeholder="Escribe aquí con tus propias palabras..."
                          className="custom-scrollbar mt-3 w-full resize-none rounded-xl border border-white/15 bg-[#0B1020]/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/30"
                        />

                        {showMinLengthHint && !hasEnoughAnswer && (
                          <p className="mt-2 text-xs font-semibold text-amber-300">
                            Escribe un poquito de lo que entendiste para
                            completar{' '}
                            {hasWeeklyAssessments ? 'esta semana' : 'la misión'}{' '}
                            ✍️
                          </p>
                        )}

                        {/* Per-week completion button */}
                        {hasWeeklyAssessments && activeWeeklyAssessment && (
                          <div className="mt-4 flex justify-end">
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.97 }}
                              onClick={handleCompleteWeekClick}
                              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                                currentWeekDone
                                  ? 'border border-mint/50 bg-mint/20 text-emerald-200 hover:bg-mint/30'
                                  : hasEnoughAnswer
                                    ? 'bg-mint text-ink shadow-md shadow-mint/25 hover:brightness-110'
                                    : 'border border-white/15 bg-white/10 text-slate-200 hover:bg-white/15'
                              }`}
                            >
                              <Check
                                className="h-3.5 w-3.5 stroke-[3]"
                                aria-hidden="true"
                              />
                              {currentWeekDone
                                ? `Semana ${activeWeeklyAssessment.week} Evaluada ✓ (Desmarcar)`
                                : `Completar Semana ${activeWeeklyAssessment.week} ✓`}
                            </motion.button>
                          </div>
                        )}
                      </div>

                      {/* Mission Completion Area */}
                      <div className="flex flex-col items-center gap-2 pt-1">
                        {hasWeeklyAssessments && node.weeklyAssessments && (
                          <p className="text-xs font-semibold text-slate-300">
                            {allWeeksEvaluated
                              ? '¡Todas las semanas evaluadas! Ya puedes reclamar tu XP 🎉'
                              : `Semanas evaluadas: ${completedWeeksCount} de ${node.weeklyAssessments.length}`}
                          </p>
                        )}

                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={handleCompleteMissionClick}
                          className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-extrabold shadow-xl transition sm:w-auto sm:min-w-[300px] sm:text-base ${
                            isCompleted
                              ? 'border border-mint/50 bg-mint/20 text-emerald-200 hover:bg-mint/30'
                              : (hasWeeklyAssessments
                                    ? allWeeksEvaluated
                                    : hasEnoughAnswer)
                                ? 'bg-gradient-to-r from-violet via-sky to-mint text-white shadow-violet/30 hover:brightness-110'
                                : 'border border-white/15 bg-white/10 text-slate-200 hover:bg-white/15'
                          }`}
                        >
                          {isCompleted
                            ? 'Misión Completada ✓ (Desmarcar)'
                            : `¡Misión Cumplida! (+${node.xp} XP) 🚀`}
                        </motion.button>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Fixed Footer Navigation */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={handlePrev}
                disabled={slideIndex === 0}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-bold text-slate-200 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Anterior
              </button>

              <div className="flex items-center gap-1.5" aria-hidden="true">
                {SLIDE_TABS.map((tab) => (
                  <span
                    key={tab.id}
                    className={`h-1.5 rounded-full transition-all ${
                      slideIndex === tab.id
                        ? 'w-6 bg-mint'
                        : 'w-1.5 bg-white/25'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                disabled={slideIndex === SLIDE_TABS.length - 1}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-ink transition hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-35"
              >
                Siguiente
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
