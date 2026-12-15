export function Footer() {
  return (
    <footer className="bg-ink px-5 py-10 text-white lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="font-display font-bold tracking-tight">
            RUTA<span className="text-violet-300">CODE</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Aprender, experimentar y crear. Un paso a la vez.
          </p>
        </div>
        <p className="text-xs text-slate-400">
          Guía educativa para principiantes · 11 a 13 años
        </p>
      </div>
    </footer>
  )
}
