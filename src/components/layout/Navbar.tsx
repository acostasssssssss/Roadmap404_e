import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Menu, X } from 'lucide-react'

interface NavbarProps {
  completedCount: number
  totalCount: number
}

const NAV_LINKS = [
  { label: 'La ruta', href: '#ruta' },
  { label: 'Fundamentos', href: '#fundamentos' },
  { label: 'Herramientas', href: '#herramientas' },
  { label: 'Python', href: '#python' },
]

export function Navbar({ completedCount, totalCount }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isComplete = totalCount > 0 && completedCount >= totalCount

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/90 text-white backdrop-blur-xl">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"
        aria-label="Navegación principal"
      >
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3" onClick={closeMenu}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet text-lg font-extrabold text-white shadow-md shadow-violet/30">
            R
          </span>
          <span className="font-display text-base font-bold tracking-tight">
            RUTA<span className="text-violet-300">CODE</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${
              isComplete
                ? 'border-mint/40 bg-mint/15 text-emerald-300'
                : 'border-white/15 bg-white/5 text-slate-200'
            }`}
            title={`${completedCount} de ${totalCount} temas completados`}
          >
            <Check className="h-3.5 w-3.5 text-mint" aria-hidden="true" />
            <span>
              {completedCount}/{totalCount}
            </span>
          </div>

          <a
            href="#ruta"
            className="hidden rounded-full bg-white px-4 py-2 text-sm font-bold text-ink transition hover:bg-violet-100 sm:inline-flex sm:items-center sm:gap-1"
          >
            Comenzar <span aria-hidden="true">↗</span>
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-white/10 md:hidden"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/10 bg-ink/95 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#ruta"
                onClick={closeMenu}
                className="mt-2 inline-flex items-center justify-center gap-1 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-ink transition hover:bg-violet-100"
              >
                Comenzar <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
