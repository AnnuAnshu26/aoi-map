import React from 'react'

export const TopBar: React.FC = () => {
  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-6 py-3 text-slate-100">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-accent/80" aria-hidden />
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold uppercase tracking-wide text-slate-400">
            AOI Creation
          </span>
          <span className="text-lg font-semibold">Satellite AOI Builder</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm hover:bg-slate-800"
          type="button"
        >
          Cancel
        </button>
        <button
          className="rounded-lg bg-accent px-4 py-1.5 text-sm font-semibold text-slate-950 hover:bg-teal-400"
          type="button"
        >
          Save AOI
        </button>
      </div>
    </header>
  )
}
