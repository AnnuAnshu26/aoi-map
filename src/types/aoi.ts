import type { GeoJsonObject } from 'geojson'

export type GeometryType = 'Point' | 'Polygon' | 'LineString'

export interface AOI {
  id: string
  name: string
  description?: string
  geometryType: GeometryType
  geometry: GeoJsonObject
  createdAt: string
}
