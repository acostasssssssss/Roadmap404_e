export interface MediaResource {
  type: 'short' | 'video'
  title: string
  youtubeId?: string
  searchQuery: string
  duration: string
  tag: 'Short Visual' | 'Video Corto' | 'Guiado'
}

export type ActionMode = 'watch' | 'code' | 'play'

export interface SubmoduleVideo {
  id: string
  week?: number
  weekLabel?: string
  day: number
  dayLabel: string
  title: string
  type: 'short' | 'video'
  youtubeId: string
  duration: string
  tag: 'Short Visual' | 'Video Corto' | 'Guiado'
  actionMode?: ActionMode
  tipNote?: string
}

export interface QuizQuestion {
  question: string
  options: string[]
  correctIndex: number
  feedback: string
}

export interface WeeklyAssessment {
  week: number
  weekLabel: string
  quiz: QuizQuestion[]
  reflectionPrompt: string
}

export interface VisualHighlight {
  emoji: string
  label: string
  caption: string
}

export interface MissionNode {
  id: string
  number: string
  phase: 1 | 2
  title: string
  subtitle: string
  emoji: string
  accentColor: string
  imageUrl: string
  highlights: VisualHighlight[]
  miniChallenge: string
  media: MediaResource
  submodules?: SubmoduleVideo[]
  quiz?: QuizQuestion[]
  reflectionPrompt?: string
  weeklyAssessments?: WeeklyAssessment[]
  xp: number
  coords: {
    x: number
    y: number
  }
}

export interface MentorTip {
  emoji: string
  title: string
  description: string
}

export interface PlayerLevel {
  number: number
  title: string
  emoji: string
  minXp: number
}
