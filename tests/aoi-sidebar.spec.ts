import { test, expect } from '@playwright/test'

test('clicking on map creates an AOI in the sidebar', async ({ page }) => {
  await page.goto('/')

  const map = page.getByTestId('map-container')
  await expect(map).toBeVisible()

  const box = await map.boundingBox()
  if (!box) throw new Error('Map bounding box missing')

  await page.mouse.click(
    box.x + box.width / 2,
    box.y + box.height / 2,
  )

  const aoiItem = page.getByTestId('aoi-item').first()
  await expect(aoiItem).toBeVisible()
})
