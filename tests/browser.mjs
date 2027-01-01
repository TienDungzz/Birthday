import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  for (const touch of [false, true]) {
    const page = await browser.newPage({
      hasTouch: touch,
      isMobile: touch,
      viewport: touch ? { width: 390, height: 844 } : { width: 1280, height: 720 },
    })
    page.setDefaultTimeout(60000)
    const errors = []
    page.on('console', msg => {
      if (msg.text().includes('Shader Error')) errors.push(msg.text())
    })
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto('http://127.0.0.1:5173/?qa')
    const activate = (selector) => (touch ? page.tap(selector) : page.click(selector))
    for (const view of ['seed', 'sprout', 'sapling', 'buds', 'bloom']) {
      await page.waitForSelector('main[data-view="' + view + '"] #action:enabled')
      assert.equal(await page.getAttribute('main', 'data-model'), 'blender')
      const report = await page.innerText('output')
      console.log(view, page.viewportSize(), report)
      assert(parseInt(report) > 0)
      const triangles = Number(report.split(' · ')[1].split(' ')[0])
      assert(triangles > 0 && triangles <= 200000)
      assert.equal(await page.locator('#target').isVisible(), view === 'seed')
      if (process.env.SHOTS) await page.screenshot({ path: '/tmp/' + view + touch + '.png' })
      if (view === 'seed') {
        await activate('#target')
      } else if (view !== 'bloom') {
        await activate('#action')
      }
    }
    await page.setViewportSize({ width: 844, height: 390 })
    await page.waitForFunction(() => document.querySelector('canvas').clientWidth === 844)
    const fits = await page.evaluate(() => {
      const title = document.querySelector("h1").getBoundingClientRect()
      const button = document.querySelector("#action").getBoundingClientRect()
      return title.bottom < innerHeight * 0.2 && button.bottom <= innerHeight
    })
    assert.ok(fits, "Landscape controls fit outside the crown")
    await activate('#action')
    await page.waitForSelector('main[data-view="seed"] #target')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    for (const stage of ['sprout', 'sapling', 'buds', 'bloom', 'seed']) {
      await activate('#action')
      assert.equal(await page.getAttribute('main', 'data-view'), stage)
    }
    assert.deepEqual(errors, [])
    await page.close()
  }
} finally {
  await browser.close()
}
