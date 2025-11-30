import { test, expect } from '@playwright/test'

test('map renders and requests WMS tiles', async ({ page }) => {
  await page.goto('/')

  const map = page.getByTestId('map-container')
  await expect(map).toBeVisible()

  const tiles = page.locator('.leaflet-tile')
  await expect(tiles).not.toHaveCount(0, { timeout: 15000 })

  const firstTile = tiles.first()
  const src = await firstTile.getAttribute('src')

  expect(src).toBeTruthy()
  expect(src!.includes('wms.nrw.de')).toBeTruthy()
})
