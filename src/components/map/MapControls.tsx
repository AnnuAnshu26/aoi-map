import React from 'react'
import { useMap } from 'react-leaflet'

export const MapControls: React.FC = () => {
  const map = useMap()

  const zoomIn = () => map.zoomIn()
  const zoomOut = () => map.zoomOut()

  return (
    <div className="pointer-events-auto absolute right-4 top-4 flex flex-col gap-2">
      <button
        type="button"
        onClick={zoomIn}
        aria-label="Zoom in"
        className="rounded-xl bg-slate-900/80 px-3 py-2 text-lg font-semibold text-slate-100 shadow-lg backdrop-blur hover:bg-slate-800"
      >
        +
      </button>
      <button
        type="button"
        onClick={zoomOut}
        aria-label="Zoom out"
        className="rounded-xl bg-slate-900/80 px-3 py-2 text-lg font-semibold text-slate-100 shadow-lg backdrop-blur hover:bg-slate-800"
      >
        −
      </button>
    </div>
  )
}
