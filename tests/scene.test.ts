import { expect, test } from 'vitest'
import { readFileSync } from 'node:fs'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { Box3 } from 'three'
import { createJourney, plantingPose, stages } from '../src/growth'
import { createSeed, framing } from '../src/scene'
import { createTree } from '../src/tree'

const bytes = readFileSync('src/tree.glb')
const tree = createTree((await new GLTFLoader().parseAsync(Uint8Array.from(bytes).buffer, '')).scene)

test('loads Tree C with a centre per blossom', () => {
  expect(tree.getObjectByName('Heartwood')).toBeDefined()
  expect(tree.hearts.count).toBe(900)
  expect(tree.petals.count).toBe(5 * tree.hearts.count)
})

test.each([320 / 568, 390 / 844, 16 / 9, 844 / 390])('frames plant at aspect %f', (aspect) => {
  for (const bloom of [false, true]) {
    const box = new Box3().setFromObject(bloom ? tree : createSeed())
    const { width, height, center } = framing(aspect, bloom)
    expect(box.max.x).toBeLessThan(width / 2)
    expect(box.min.x).toBeGreaterThan(-width / 2)
    expect(box.max.y).toBeLessThan(center + height * 0.36)
    expect(box.min.y).toBeGreaterThan(center - height * 0.32)
  }
})

test('grows the sprout, trunk, branches, leaves and buds before bloom', () => {
  expect(plantingPose(1.15)).toMatchObject({ fall: 1, sprout: 0 })
  expect(plantingPose(3)).toMatchObject({ sprout: 1, sapling: 0 })
  expect(plantingPose(5)).toMatchObject({ sapling: 1, trunk: 0 })
  expect(plantingPose(6).trunk).toBeGreaterThan(0)
  expect(plantingPose(7).branches).toBeGreaterThan(0)
  expect(plantingPose(9).leaves).toBeGreaterThan(0)
  expect(plantingPose(10)).toMatchObject({ buds: 1, flowers: 0 })
  expect(plantingPose(13).flowers).toBe(1)
})

test.each([true,false])('preserves stage order and ignores repeat input, reduced=%s', reduced => {
  const journey = createJourney(null)
  for (const next of stages.slice(1)) {
    journey.advance(0)
    journey.advance(300)
    expect(journey.sample(reduced ? 0 : 6000, reduced)).toBe(next.at)
    expect(journey.stage).toBe(next)
  }
  journey.advance(7000)
  expect(journey.stage.id).toBe('seed')
})

test('keeps the blossom and leaf geometry within the mobile triangle budget', () => {
  const triangles = [tree.petals, tree.hearts, tree.leaves].reduce(
    (sum, mesh) => sum + mesh.count * (mesh.geometry.index?.count ?? mesh.geometry.attributes.position.count) / 3,
    0,
  )
  expect(tree.leaves.count).toBe(450)
  expect(triangles).toBeLessThan(90000)
})
