import { expect, test } from 'vitest'
import { createStar } from '../src/scene'

test('star is centered with visible depth', () => {
  const geometry = createStar().geometry
  geometry.computeBoundingBox()
  const { min, max } = geometry.boundingBox!
  expect(min.clone().add(max).length()).toBeLessThan(0.001)
  expect(max.z - min.z).toBeGreaterThan(0.2)
})
