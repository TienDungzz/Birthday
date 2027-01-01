import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
  args: ['--enable-unsafe-swiftshader'],
})
const base = 'http://127.0.0.1:' + server.httpServer.address().port

async function coldStart() {
  const page = await browser.newPage({
    hasTouch: true, isMobile: true, deviceScaleFactor: 3,
    viewport: { width: 390, height: 844 },
  })
  await page.goto(base + '/?qa')
  await page.waitForSelector('main[data-view="seed"] canvas')
  const report = await page.evaluate(() => {
    const resources = performance.getEntriesByType('resource')
    return {
      elapsedMs: Math.round(performance.now()),
      resourceBytes: resources.reduce((sum, entry) => sum + entry.encodedBodySize, 0),
      canvasWidth: document.querySelector('canvas').width,
    }
  })
  console.log('Fresh browser context', report)
  assert.equal(report.canvasWidth, 585)
  assert.ok(report.resourceBytes < 3000000)
  return page
}

async function sample(page, view) {
  await page.waitForSelector('main[data-view="' + view + '"] canvas')
  const report = await page.evaluate(() => new Promise((resolve) => {
    const intervals = []
    const start = performance.now()
    let last = start
    const canvas = document.querySelector('canvas')
    let lost = false
    canvas.addEventListener('webglcontextlost', () => { lost = true })
    function tick(now) {
      if (now > last) intervals.push(now - last)
      last = now
      if (now - start < 60000) return requestAnimationFrame(tick)
      intervals.sort((a,b) => a-b)
      resolve({
        frames: intervals.length,
        p95Ms: Math.round(intervals[Math.ceil(intervals.length * .95) - 1]),
        lost, render: document.querySelector('output').textContent.split(' · p95')[0],
      })
    }
    requestAnimationFrame(tick)
  }))
  console.log(view, report)
  assert.equal(report.lost, false)
}

try {
  for (let i = 0; i < 2; i++) await (await coldStart()).close()
  const page = await coldStart()
  await sample(page, 'seed')
  await page.tap('#target')
  for (const stage of ['sprout', 'sapling', 'buds']) {
    await page.waitForSelector('main[data-view=' + stage + '] #action:enabled')
    await page.tap('#action')
  }
  await sample(page, 'bloom')
} finally {
  await browser.close()
  await server.close()
}
