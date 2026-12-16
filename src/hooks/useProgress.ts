import { useCallback, useEffect, useMemo, useState } from 'react'
import type { MissionNode, PlayerLevel } from '../types/roadmap'
import { fireCompletionConfetti, fireTopicConfetti } from '../utils/confetti'

const STORAGE_KEY = 'rutacode-v2-progress'

const LEVELS: PlayerLevel[] = [
  { number: 1, title: 'Explorador', emoji: '🧭', minXp: 0 },
  { number: 2, title: 'Constructor', emoji: '🛠️', minXp: 300 },
  { number: 3, title: 'Coder Python', emoji: '🐍', minXp: 650 },
  { number: 4, title: 'Creador IA', emoji: '🤖', minXp: 1100 },
]

interface StoredProgress {
  completedIds: string[]
  watchedVideos: string[]
  completedWeeks: string[]
  answers: Record<string, string>
}

function getLevelForXp(xp: number): PlayerLevel {
  let current = LEVELS[0]
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXp) {
      current = lvl
    }
  }
  return current
}

function loadSavedProgress(validIds: string[]): StoredProgress {
  const empty: StoredProgress = {
    completedIds: [],
    watchedVideos: [],
    completedWeeks: [],
    answers: {},
  }

  if (typeof window === 'undefined') return empty

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return empty

    const parsed: unknown = JSON.parse(raw)
    const validSet = new Set(validIds)

    // Backward compatibility: older versions stored string[] directly
    if (Array.isArray(parsed)) {
      return {
        completedIds: parsed.filter(
          (item): item is string =>
            typeof item === 'string' && validSet.has(item),
        ),
        watchedVideos: [],
        completedWeeks: [],
        answers: {},
      }
    }

    if (parsed && typeof parsed === 'object') {
      const obj = parsed as Record<string, unknown>

      const completedIds = Array.isArray(obj.completedIds)
        ? obj.completedIds.filter(
            (item): item is string =>
              typeof item === 'string' && validSet.has(item),
          )
        : []

      const watchedVideos = Array.isArray(obj.watchedVideos)
        ? obj.watchedVideos.filter(
            (item): item is string => typeof item === 'string',
          )
        : []

      const completedWeeks = Array.isArray(obj.completedWeeks)
        ? obj.completedWeeks.filter(
            (item): item is string => typeof item === 'string',
          )
        : []

      const answers: Record<string, string> = {}
      if (
        obj.answers &&
        typeof obj.answers === 'object' &&
        !Array.isArray(obj.answers)
      ) {
        for (const [key, value] of Object.entries(
          obj.answers as Record<string, unknown>,
        )) {
          if (typeof value === 'string') {
            answers[key] = value
          }
        }
      }

      return { completedIds, watchedVideos, completedWeeks, answers }
    }

    return empty
  } catch {
    return empty
  }
}

export function useProgress(nodes: MissionNode[]) {
  const validIds = useMemo(() => nodes.map((node) => node.id), [nodes])

  const [progress, setProgress] = useState<StoredProgress>(() =>
    loadSavedProgress(validIds),
  )

  const { completedIds, watchedVideos, completedWeeks, answers } = progress

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [progress])

  const isCompleted = useCallback(
    (id: string): boolean => completedIds.includes(id),
    [completedIds],
  )

  const toggleMission = useCallback(
    (id: string): void => {
      const alreadyCompleted = completedIds.includes(id)
      const nextIds = alreadyCompleted
        ? completedIds.filter((item) => item !== id)
        : [...completedIds, id]

      setProgress((prev) => ({
        ...prev,
        completedIds: nextIds,
      }))

      if (!alreadyCompleted) {
        if (validIds.length > 0 && nextIds.length === validIds.length) {
          fireCompletionConfetti()
        } else {
          fireTopicConfetti()
        }
      }
    },
    [completedIds, validIds.length],
  )

  const isVideoWatched = useCallback(
    (videoId: string): boolean => watchedVideos.includes(videoId),
    [watchedVideos],
  )

  const toggleVideoWatched = useCallback((videoId: string): void => {
    setProgress((prev) => {
      const exists = prev.watchedVideos.includes(videoId)
      const nextWatched = exists
        ? prev.watchedVideos.filter((id) => id !== videoId)
        : [...prev.watchedVideos, videoId]
      return {
        ...prev,
        watchedVideos: nextWatched,
      }
    })
  }, [])

  const isWeekCompleted = useCallback(
    (weekKey: string): boolean => completedWeeks.includes(weekKey),
    [completedWeeks],
  )

  const toggleWeekCompleted = useCallback(
    (weekKey: string): void => {
      const alreadyDone = completedWeeks.includes(weekKey)
      setProgress((prev) => ({
        ...prev,
        completedWeeks: alreadyDone
          ? prev.completedWeeks.filter((key) => key !== weekKey)
          : [...prev.completedWeeks, weekKey],
      }))

      if (!alreadyDone) {
        fireTopicConfetti()
      }
    },
    [completedWeeks],
  )

  const saveAnswer = useCallback((key: string, text: string): void => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [key]: text,
      },
    }))
  }, [])

  const getAnswer = useCallback(
    (key: string): string => answers[key] ?? '',
    [answers],
  )

  const resetProgress = useCallback((): void => {
    setProgress({
      completedIds: [],
      watchedVideos: [],
      completedWeeks: [],
      answers: {},
    })
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const exportProgress = useCallback((): void => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return

    const payload = {
      version: 2,
      exportedAt: new Date().toISOString(),
      completedIds: progress.completedIds,
      watchedVideos: progress.watchedVideos,
      completedWeeks: progress.completedWeeks,
      answers: progress.answers,
    }

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'rutacode-progreso-elias.json'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }, [progress])

  const importProgress = useCallback(
    (rawJson: string): { ok: boolean; message: string } => {
      try {
        const parsed: unknown = JSON.parse(rawJson)
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return {
            ok: false,
            message: 'El archivo no tiene el formato de respaldo de Ruta Code.',
          }
        }

        const obj = parsed as Record<string, unknown>

        if (
          !Array.isArray(obj.completedIds) ||
          !Array.isArray(obj.watchedVideos) ||
          !Array.isArray(obj.completedWeeks) ||
          !obj.answers ||
          typeof obj.answers !== 'object' ||
          Array.isArray(obj.answers)
        ) {
          return {
            ok: false,
            message:
              'Faltan campos válidos en el archivo (completedIds, watchedVideos, completedWeeks o answers).',
          }
        }

        const validSet = new Set(validIds)

        const nextCompletedIds = obj.completedIds.filter(
          (item): item is string =>
            typeof item === 'string' && validSet.has(item),
        )
        const nextWatchedVideos = obj.watchedVideos.filter(
          (item): item is string => typeof item === 'string',
        )
        const nextCompletedWeeks = obj.completedWeeks.filter(
          (item): item is string => typeof item === 'string',
        )

        const nextAnswers: Record<string, string> = {}
        for (const [key, value] of Object.entries(
          obj.answers as Record<string, unknown>,
        )) {
          if (typeof value === 'string') {
            nextAnswers[key] = value
          }
        }

        const nextState: StoredProgress = {
          completedIds: nextCompletedIds,
          watchedVideos: nextWatchedVideos,
          completedWeeks: nextCompletedWeeks,
          answers: nextAnswers,
        }

        setProgress(nextState)
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState))
        } catch {
          // Ignore storage errors
        }

        return {
          ok: true,
          message: '¡Progreso restaurado correctamente! ✓',
        }
      } catch {
        return {
          ok: false,
          message: 'No se pudo leer el archivo JSON. Verifica que no esté dañado.',
        }
      }
    },
    [validIds],
  )

  const totalCount = nodes.length
  const completedCount = completedIds.length
  const percentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  const totalXp = useMemo(
    () =>
      nodes.reduce(
        (sum, node) => (completedIds.includes(node.id) ? sum + node.xp : sum),
        0,
      ),
    [nodes, completedIds],
  )

  const maxXp = useMemo(
    () => nodes.reduce((sum, node) => sum + node.xp, 0),
    [nodes],
  )

  const level = useMemo(() => getLevelForXp(totalXp), [totalXp])

  return {
    completedIds,
    isCompleted,
    toggleMission,
    toggleTopic: toggleMission,
    watchedVideos,
    isVideoWatched,
    toggleVideoWatched,
    completedWeeks,
    isWeekCompleted,
    toggleWeekCompleted,
    answers,
    saveAnswer,
    getAnswer,
    completedCount,
    totalCount,
    percentage,
    totalXp,
    maxXp,
    level,
    resetProgress,
    exportProgress,
    importProgress,
  }
}
