import React from 'react'
import { useAoiStore } from '../../store/aoiStore'

export const Sidebar: React.FC = () => {
  const {
    aois,
    selectedAoiId,
    selectAOI,
    showWms,
    showAois,
    toggleShowWms,
    toggleShowAois,
  } = useAoiStore()

  return (
    <aside className="flex h-full w-80 flex-col border-r border-slate-800 bg-slate-900/70">
      <div className="flex items-center justify-between px-4 py-3">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
          Areas of Interest
        </h2>
        <button
          className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-200 hover:bg-slate-700"
          type="button"
        >
          + New AOI
        </button>
      </div>

      <div className="border-t border-slate-800" />

      <div className="px-4 py-2 text-[11px] text-slate-300">
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
          Layers
        </p>
        <div className="space-y-1">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={showWms}
              onChange={toggleShowWms}
              className="h-3 w-3 rounded border-slate-600 bg-slate-900"
              aria-label="Toggle satellite imagery layer"
            />
            <span>Satellite imagery (WMS)</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={showAois}
              onChange={toggleShowAois}
              className="h-3 w-3 rounded border-slate-600 bg-slate-900"
              aria-label="Toggle AOI layer"
            />
            <span>AOI layer</span>
          </label>
        </div>
      </div>

      <div className="border-t border-slate-800" />

      <div className="flex-1 overflow-y-auto px-2 py-2">
        {aois.length === 0 && (
          <p className="px-2 text-xs text-slate-500">
            No AOIs yet. Use the map tools to draw one.
          </p>
        )}

        <ul className="space-y-1">
          {aois.map((aoi) => {
            const isActive = aoi.id === selectedAoiId
            return (
              <li key={aoi.id}>
                <button
                  type="button"
                  onClick={() => selectAOI(aoi.id)}
                  className={`flex w-full flex-col rounded-md px-3 py-2 text-left text-xs ${
                    isActive
                      ? 'bg-slate-800/90 text-slate-100'
                      : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800/80'
                  }`}
                  data-testid="aoi-item"
                >
                  <span className="font-medium">{aoi.name}</span>
                  <span className="text-[10px] text-slate-400">
                    {aoi.geometryType} •{' '}
                    {new Date(aoi.createdAt).toLocaleString()}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  )
}
