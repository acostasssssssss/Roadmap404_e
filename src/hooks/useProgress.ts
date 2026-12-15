import { useCallback, useEffect, useState } from 'react'
import { fireCompletionConfetti, fireTopicConfetti } from '../utils/confetti'

const STORAGE_KEY = 'rutacode-progress-v1'

function loadSavedProgress(validIds: string[]): string[] {
  if (typeof window === 'undefined') return []

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    const validSet = new Set(validIds)
    return parsed.filter(
      (item): item is string => typeof item === 'string' && validSet.has(item),
    )
  } catch {
    return []
  }
}

export function useProgress(topicIds: string[]) {
  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    loadSavedProgress(topicIds),
  )

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds))
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [completedIds])

  const isCompleted = useCallback(
    (id: string): boolean => completedIds.includes(id),
    [completedIds],
  )

  const toggleTopic = useCallback(
    (id: string): void => {
      const alreadyCompleted = completedIds.includes(id)
      const nextIds = alreadyCompleted
        ? completedIds.filter((item) => item !== id)
        : [...completedIds, id]

      setCompletedIds(nextIds)

      if (!alreadyCompleted) {
        if (topicIds.length > 0 && nextIds.length === topicIds.length) {
          fireCompletionConfetti()
        } else {
          fireTopicConfetti()
        }
      }
    },
    [completedIds, topicIds.length],
  )

  const resetProgress = useCallback((): void => {
    setCompletedIds([])
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const totalCount = topicIds.length
  const completedCount = completedIds.length
  const percentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  return {
    completedIds,
    isCompleted,
    toggleTopic,
    completedCount,
    totalCount,
    percentage,
    resetProgress,
  }
}
