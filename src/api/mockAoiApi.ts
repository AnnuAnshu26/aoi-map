import type { AOI } from '../types/aoi'

let aois: AOI[] = []

export const listAOIs = async (): Promise<AOI[]> => {
  return aois
}

export const createAOI = async (aoi: AOI): Promise<AOI> => {
  aois.push(aoi)
  return aoi
}

export const deleteAOI = async (id: string): Promise<void> => {
  aois = aois.filter((a) => a.id !== id)
}
