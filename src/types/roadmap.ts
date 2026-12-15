export interface VideoResource {
  title: string
  youtubeId: string
  duration: string
  tag: 'Visual' | 'Teórico-Práctico' | 'Guiado'
  description: string
}

export interface LanguageItem {
  name: string
  description: string
}

export interface ToolItem {
  name: string
  description: string
  iconUrl: string
}

export interface ProgramStep {
  emoji: string
  title: string
  description: string
  bgClass: string
}

export interface RoadmapTopic {
  id: string
  stepNumber: string
  badge: string
  badgeClass: string
  emoji: string
  title: string
  description: string
  bullets?: string[]
  languages?: LanguageItem[]
  tools?: ToolItem[]
  steps?: ProgramStep[]
  miniChallenge: string
  video: VideoResource
  fullWidth?: boolean
}

export interface PurposeCard {
  emoji: string
  title: string
  description: string
}

export interface ExampleCard {
  title: string
  description: string
  imageUrl: string
  imageAlt: string
}

export interface PythonStep {
  number: string
  text: string
  code?: string
}

export interface MentorTip {
  emoji: string
  title: string
  description: string
}
