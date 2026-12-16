import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Check, Sparkles, Star, Trophy } from 'lucide-react'
import type { MissionNode } from '../../types/roadmap'

interface RoadmapMapProps {
  nodes: MissionNode[]
  completedIds: string[]
  onSelectNode: (node: MissionNode) => void
  onSelectFinalBoss: () => void
}

interface Point {
  x: number
  y: number
}

const START_PORTAL: Point = { x: 8, y: 17 }
const BOSS_PORTAL: Point = { x: 90, y: 73 }

/**
 * Generates a smooth cubic Bézier SVG path (Catmull-Rom spline)
 * that passes cleanly through every point in order.
 */
function buildSmoothPath(points: Point[], tension = 0.22): string {
  if (points.length < 2) return ''

  let d = `M ${points[0].x} ${points[0].y}`

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[Math.min(points.length - 1, i + 2)]

    const cp1x = p1.x + (p2.x - p0.x) * tension
    const cp1y = p1.y + (p2.y - p0.y) * tension
    const cp2x = p2.x - (p3.x - p1.x) * tension
    const cp2y = p2.y - (p3.y - p1.y) * tension

    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x} ${p2.y}`
  }

  return d
}

export function RoadmapMap({
  nodes,
  completedIds,
  onSelectNode,
  onSelectFinalBoss,
}: RoadmapMapProps) {
  const completedSet = useMemo(() => new Set(completedIds), [completedIds])

  const activeNodeId = useMemo(() => {
    const next = nodes.find((node) => !completedSet.has(node.id))
    return next?.id ?? null
  }, [nodes, completedSet])

  const allCompleted = nodes.length > 0 && completedSet.size >= nodes.length

  const pathPoints = useMemo<Point[]>(
    () => [START_PORTAL, ...nodes.map((node) => node.coords), BOSS_PORTAL],
    [nodes],
  )

  const svgPathD = useMemo(() => buildSmoothPath(pathPoints), [pathPoints])

  // Progress ratio along the path (Start -> completed missions -> Boss)
  const progressRatio = useMemo(() => {
    if (nodes.length === 0) return 0
    if (allCompleted) return 1
    // Count furthest completed mission index to illuminate the route smoothly
    const completedCount = completedSet.size
    return Math.min(1, (completedCount + 0.35) / (nodes.length + 1))
  }, [nodes.length, completedSet.size, allCompleted])

  const phase1Nodes = useMemo(
    () => nodes.filter((node) => node.phase === 1),
    [nodes],
  )
  const phase2Nodes = useMemo(
    () => nodes.filter((node) => node.phase === 2),
    [nodes],
  )

  return (
    <section
      aria-label="Mapa de misiones Ruta Code"
      className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8"
    >
      {/* =======================================================
          DESKTOP: 2.5D Curved Mission Map (md+)
         ======================================================= */}
      <div className="relative hidden md:block">
        <div className="relative mx-auto aspect-[16/10] min-h-[700px] w-full overflow-visible rounded-[2.25rem] border border-white/10 bg-[#0F172A]/55 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-md">
          {/* Subtle inner ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.25rem]"
          >
            <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-violet/15 blur-3xl" />
            <div className="absolute -right-16 bottom-8 h-72 w-72 rounded-full bg-mint/15 blur-3xl" />
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky/10 blur-3xl" />
          </div>

          {/* Floating World Labels */}
          <div className="pointer-events-none absolute left-6 top-3 z-10 inline-flex items-center gap-2 rounded-full border border-violet/35 bg-violet/15 px-4 py-1.5 text-xs font-bold tracking-wide text-violet-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
            MUNDO 1 · FUNDAMENTOS Y PYTHON
          </div>

          <div className="pointer-events-none absolute left-6 top-[57%] z-10 inline-flex items-center gap-2 rounded-full border border-sky/35 bg-sky/15 px-4 py-1.5 text-xs font-bold tracking-wide text-sky-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            MUNDO 2 · ERA MODERNA E IA
          </div>

          {/* Curved SVG Route */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="roadmapNeonGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#705CF6" />
                <stop offset="52%" stopColor="#4B9CF5" />
                <stop offset="100%" stopColor="#19B887" />
              </linearGradient>
              <filter
                id="roadmapGlow"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feGaussianBlur stdDeviation="0.9" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Layer 1: Base translucent track */}
            <path
              d={svgPathD}
              fill="none"
              stroke="rgba(255, 255, 255, 0.14)"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeDasharray="1.8 1.4"
            />

            {/* Layer 2: Illuminated neon progress path */}
            <motion.path
              d={svgPathD}
              fill="none"
              stroke="url(#roadmapNeonGradient)"
              strokeWidth="1.5"
              strokeLinecap="round"
              filter="url(#roadmapGlow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: progressRatio }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          {/* Start Portal: Scratch Dominado ✓ */}
          <div
            style={{ left: `${START_PORTAL.x}%`, top: `${START_PORTAL.y}%` }}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
          >
            <div className="flex flex-col items-center">
              <div className="grid h-14 w-14 place-items-center rounded-2xl border-2 border-mint/70 bg-emerald-950/90 text-2xl shadow-[0_10px_25px_rgba(25,184,135,0.35)]">
                🧩
              </div>
              <span className="mt-2 whitespace-nowrap rounded-full border border-mint/40 bg-ink/90 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 shadow">
                Scratch Dominado ✓
              </span>
            </div>
          </div>

          {/* 10 Interactive Mission Nodes */}
          {nodes.map((node) => {
            const isCompleted = completedSet.has(node.id)
            const isActive = activeNodeId === node.id

            return (
              <div
                key={node.id}
                style={{ left: `${node.coords.x}%`, top: `${node.coords.y}%` }}
                className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
              >
                {/* Floating Rocket Avatar on active mission */}
                {isActive && (
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 left-1/2 z-30 -translate-x-1/2"
                    animate={{ y: [0, -7, 0] }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-2xl drop-shadow-[0_6px_12px_rgba(112,92,246,0.7)]">
                        🚀
                      </span>
                      <span className="mt-0.5 rounded-full bg-violet px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white shadow">
                        Aquí vas
                      </span>
                    </div>
                  </motion.div>
                )}

                <motion.button
                  type="button"
                  onClick={() => onSelectNode(node)}
                  whileHover={{ scale: 1.12, y: -4 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label={`Misión ${node.number}: ${node.title}${
                    isCompleted ? ' (Completada)' : isActive ? ' (Recomendada)' : ''
                  }`}
                  className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
                >
                  {/* Active subtle pulse ring */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 h-16 w-16 animate-ping rounded-full bg-violet/35"
                    />
                  )}

                  {/* 2.5D Circular Node */}
                  <div
                    className={`relative grid h-16 w-16 place-items-center rounded-full border-2 text-2xl transition-shadow duration-300 ${
                      isCompleted
                        ? 'border-mint bg-gradient-to-b from-emerald-800/95 to-emerald-950 shadow-[0_8px_0_rgba(16,95,70,0.9),0_14px_30px_rgba(25,184,135,0.45)]'
                        : isActive
                          ? 'border-violet-300 bg-gradient-to-b from-violet to-indigo-900 shadow-[0_8px_0_rgba(67,56,202,0.95),0_16px_34px_rgba(112,92,246,0.6)]'
                          : 'border-white/25 bg-gradient-to-b from-slate-800/90 to-slate-950/95 shadow-[0_7px_0_rgba(15,23,42,0.95),0_12px_24px_rgba(0,0,0,0.45)] group-hover:border-sky/60'
                    }`}
                  >
                    {/* Subtle glossy top reflection */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-2 top-1 h-4 rounded-full bg-white/15 blur-[1px]"
                    />

                    <span className="relative z-10" aria-hidden="true">
                      {node.emoji}
                    </span>

                    {/* Top-right status badge */}
                    {isCompleted ? (
                      <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-emerald-200 bg-mint text-ink shadow-md">
                        <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                      </span>
                    ) : (
                      <span
                        className={`absolute -right-1.5 -top-1.5 flex h-6 min-w-6 items-center justify-center rounded-full border px-1 text-[10px] font-extrabold ${
                          isActive
                            ? 'border-violet-200 bg-white text-violet'
                            : 'border-white/20 bg-ink text-slate-300'
                        }`}
                      >
                        {node.number}
                      </span>
                    )}

                    {/* Completed mini star */}
                    {isCompleted && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 -left-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-300 text-amber-950 shadow"
                      >
                        <Star className="h-3 w-3 fill-current" />
                      </span>
                    )}
                  </div>

                  {/* Compact label below node */}
                  <div className="mt-3 max-w-[132px] rounded-xl border border-white/10 bg-ink/85 px-2.5 py-1 text-center backdrop-blur-md transition group-hover:border-white/25">
                    <p className="line-clamp-2 text-[11px] font-bold leading-tight text-white">
                      {node.title}
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold text-slate-400">
                      {isCompleted ? '¡Completada!' : `+${node.xp} XP`}
                    </p>
                  </div>
                </motion.button>
              </div>
            )
          })}

          {/* Final Boss Portal: Jefe Final 🏆 (interactive button) */}
          <div
            style={{ left: `${BOSS_PORTAL.x}%`, top: `${BOSS_PORTAL.y}%` }}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
          >
            <motion.button
              type="button"
              onClick={onSelectFinalBoss}
              whileHover={{ scale: 1.12, y: -4 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Abrir Portal Jefe Final"
              className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
            >
              {allCompleted && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-16 w-16 animate-ping rounded-2xl bg-amber-400/35"
                />
              )}
              <div
                className={`relative grid h-16 w-16 place-items-center rounded-2xl border-2 text-2xl transition duration-300 ${
                  allCompleted
                    ? 'border-amber-200 bg-gradient-to-b from-amber-300 to-amber-500 text-ink shadow-[0_8px_0_rgba(180,83,9,0.9),0_0_42px_rgba(251,191,36,0.75)]'
                    : 'border-amber-300/55 bg-gradient-to-b from-slate-800 to-slate-950 text-amber-300 shadow-[0_7px_0_rgba(15,23,42,0.95),0_12px_28px_rgba(251,191,36,0.22)] group-hover:border-amber-300 group-hover:shadow-[0_7px_0_rgba(15,23,42,0.95),0_0_32px_rgba(251,191,36,0.5)]'
                }`}
              >
                <Trophy className="h-7 w-7" aria-hidden="true" />
              </div>
              <span
                className={`mt-2.5 whitespace-nowrap rounded-full border px-3 py-0.5 text-[11px] font-bold shadow transition ${
                  allCompleted
                    ? 'border-amber-300 bg-amber-400/25 text-amber-200'
                    : 'border-amber-300/30 bg-ink/90 text-amber-200 group-hover:border-amber-300/70'
                }`}
              >
                Jefe Final 🏆
              </span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* =======================================================
          MOBILE: Vertical Zigzag Mission Path (< md)
         ======================================================= */}
      <div className="relative md:hidden">
        {/* Vertical glowing line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-1/2 top-10 w-1 -translate-x-1/2 rounded-full bg-white/10"
        >
          <motion.div
            className="w-full rounded-full bg-gradient-to-b from-violet via-sky to-mint"
            initial={{ height: '0%' }}
            animate={{ height: `${Math.round(progressRatio * 100)}%` }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6">
          {/* Start Portal */}
          <div className="inline-flex items-center gap-2 rounded-full border border-mint/40 bg-emerald-950/90 px-4 py-2 text-xs font-bold text-emerald-300 shadow-lg">
            <span>🧩</span> Scratch Dominado ✓
          </div>

          {/* World 1 Header */}
          <div className="rounded-full border border-violet/35 bg-violet/15 px-4 py-1 text-[11px] font-bold tracking-wide text-violet-200 backdrop-blur">
            MUNDO 1 · FUNDAMENTOS Y PYTHON
          </div>

          {phase1Nodes.map((node, index) => (
            <MobileMissionItem
              key={node.id}
              node={node}
              align={index % 2 === 0 ? 'left' : 'right'}
              isCompleted={completedSet.has(node.id)}
              isActive={activeNodeId === node.id}
              onSelect={onSelectNode}
            />
          ))}

          {/* World 2 Header */}
          <div className="mt-2 rounded-full border border-sky/35 bg-sky/15 px-4 py-1 text-[11px] font-bold tracking-wide text-sky-200 backdrop-blur">
            MUNDO 2 · ERA MODERNA E IA
          </div>

          {phase2Nodes.map((node, index) => (
            <MobileMissionItem
              key={node.id}
              node={node}
              align={index % 2 === 0 ? 'right' : 'left'}
              isCompleted={completedSet.has(node.id)}
              isActive={activeNodeId === node.id}
              onSelect={onSelectNode}
            />
          ))}

          {/* Final Boss Portal (mobile button) */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onSelectFinalBoss}
            className={`mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold shadow-lg transition ${
              allCompleted
                ? 'border-amber-300 bg-amber-400/25 text-amber-200 shadow-[0_0_24px_rgba(251,191,36,0.45)]'
                : 'border-amber-300/45 bg-slate-900/90 text-amber-200 hover:border-amber-300'
            }`}
          >
            <Trophy className="h-4 w-4" aria-hidden="true" />
            Jefe Final 🏆
          </motion.button>
        </div>
      </div>
    </section>
  )
}

interface MobileMissionItemProps {
  node: MissionNode
  align: 'left' | 'right'
  isCompleted: boolean
  isActive: boolean
  onSelect: (node: MissionNode) => void
}

function MobileMissionItem({
  node,
  align,
  isCompleted,
  isActive,
  onSelect,
}: MobileMissionItemProps) {
  return (
    <div
      className={`flex w-full ${
        align === 'left' ? 'justify-start pl-2' : 'justify-end pr-2'
      }`}
    >
      <motion.button
        type="button"
        onClick={() => onSelect(node)}
        whileTap={{ scale: 0.97 }}
        className={`relative flex w-[82%] max-w-xs cursor-pointer items-center gap-3.5 rounded-2xl border p-3.5 text-left backdrop-blur-md transition ${
          isCompleted
            ? 'border-mint/50 bg-emerald-950/80 shadow-[0_8px_24px_rgba(25,184,135,0.22)]'
            : isActive
              ? 'border-violet-300/70 bg-violet/25 shadow-[0_8px_28px_rgba(112,92,246,0.35)]'
              : 'border-white/15 bg-slate-900/80'
        }`}
      >
        {isActive && (
          <motion.span
            aria-hidden="true"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-2 -top-4 text-xl"
          >
            🚀
          </motion.span>
        )}

        <div
          className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 text-xl ${
            isCompleted
              ? 'border-mint bg-emerald-900'
              : isActive
                ? 'border-violet-300 bg-violet'
                : 'border-white/20 bg-slate-800'
          }`}
        >
          <span aria-hidden="true">{node.emoji}</span>
          {isCompleted && (
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-mint text-ink">
              <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400">
            <span>Misión {node.number}</span>
            <span>·</span>
            <span className={isCompleted ? 'text-emerald-300' : 'text-violet-300'}>
              {isCompleted ? 'Completada ★' : `+${node.xp} XP`}
            </span>
          </div>
          <p className="mt-0.5 truncate text-sm font-bold text-white">
            {node.title}
          </p>
          <p className="line-clamp-1 text-xs text-slate-300">{node.subtitle}</p>
        </div>
      </motion.button>
    </div>
  )
}
