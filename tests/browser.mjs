import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
  args: ['--enable-unsafe-swiftshader']
})
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('http://127.0.0.1:5173/')
  await page.waitForSelector('canvas', { timeout: 8000 })
  for (const [width, height] of [[1280, 800], [390, 844]]) {
    await page.setViewportSize({ width, height })
    await page.waitForFunction(w => document.querySelector('canvas').clientWidth === w, width)
    await page.mouse.move(width * 0.9, height / 2)
    const before = await page.screenshot()
    await page.mouse.move(width * 0.2, height / 2)
    assert(!before.equals(await page.screenshot()))
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
