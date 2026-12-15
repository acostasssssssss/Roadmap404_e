import confetti from 'canvas-confetti'

const BRAND_COLORS = ['#705CF6', '#19B887', '#4B9CF5']

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function fireTopicConfetti(): void {
  if (prefersReducedMotion()) return

  confetti({
    particleCount: 45,
    spread: 65,
    startVelocity: 32,
    origin: { y: 0.72 },
    colors: BRAND_COLORS,
    disableForReducedMotion: true,
  })
}

export function fireCompletionConfetti(): void {
  if (prefersReducedMotion()) return

  confetti({
    particleCount: 80,
    angle: 60,
    spread: 70,
    origin: { x: 0.05, y: 0.65 },
    colors: BRAND_COLORS,
    disableForReducedMotion: true,
  })

  confetti({
    particleCount: 80,
    angle: 120,
    spread: 70,
    origin: { x: 0.95, y: 0.65 },
    colors: BRAND_COLORS,
    disableForReducedMotion: true,
  })
}
