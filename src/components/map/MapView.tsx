import React from 'react'
import { MapContainer, WMSTileLayer, useMapEvents, GeoJSON } from 'react-leaflet'
import type { Point as GeoJSONPoint } from 'geojson'
import { useAoiStore } from '../../store/aoiStore'
import { MapControls } from './MapControls'
import { v4 as uuid } from 'uuid'

const NRW_CENTER: [number, number] = [51.5, 7.5] 

const ClickToCreateAOI: React.FC = () => {
  const addAOI = useAoiStore((s) => s.addAOI)

  useMapEvents({
    click(e) {
      const point: GeoJSONPoint = {
        type: 'Point',
        coordinates: [e.latlng.lng, e.latlng.lat],
      }

      addAOI({
        id: uuid(),
        name: `AOI @ ${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`,
        description: 'Created by clicking on the map',
        geometryType: 'Point',
        geometry: point,
        createdAt: new Date().toISOString(),
      })
    },
  })

  return null
}

export const MapView: React.FC = () => {
  const aois = useAoiStore((s) => s.aois)
  const showWms = useAoiStore((s) => s.showWms)
  const showAois = useAoiStore((s) => s.showAois)

  return (
    <div className="relative h-full w-full" data-testid="map-container">
      <MapContainer
        center={NRW_CENTER}
        zoom={8}
        minZoom={5}
        maxZoom={19}
        className="h-full w-full"
        attributionControl
      >
        {showWms && (
  <WMSTileLayer
    url="https://www.wms.nrw.de/geobasis/wms_nw_dop"
    params={{
      layers: 'nw_dop_rgb',
      format: 'image/png',
      transparent: false,
    }}
  />
)}

{showAois &&
  aois.map((aoi) => (
    <GeoJSON key={aoi.id} data={aoi.geometry} />
  ))}

        <ClickToCreateAOI />
        <MapControls />
      </MapContainer>

      <div className="pointer-events-none absolute left-4 bottom-4 rounded-lg bg-slate-900/70 px-3 py-2 text-xs text-slate-200 backdrop-blur">
        Click anywhere on the map to create an AOI point.
      </div>
    </div>
  )
}
