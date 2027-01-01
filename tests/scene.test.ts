import { expect, test } from 'vitest'
import { readFileSync } from 'node:fs'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { Box3 } from 'three'
import { createSeed, framing, plantingPose } from '../src/scene'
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

test('buries the seed before growth and opens flowers last', () => {
  expect(plantingPose(0).fall).toBe(0)
  expect(plantingPose(0.25).lift).toBeGreaterThan(0)
  expect(plantingPose(1.15)).toMatchObject({ fall: 1, growth: 0 })
  expect(plantingPose(2).growth).toBeGreaterThan(0)
  expect(plantingPose(2).flowers).toBe(0)
  expect(plantingPose(3.4)).toMatchObject({ distance: 1, growth: 1, flowers: 1 })
})

test('keeps the blossom and leaf geometry within the mobile triangle budget', () => {
  const triangles = [tree.petals, tree.hearts, tree.leaves].reduce(
    (sum, mesh) => sum + mesh.count * (mesh.geometry.index?.count ?? mesh.geometry.attributes.position.count) / 3,
    0,
  )
  expect(tree.leaves.count).toBe(450)
  expect(triangles).toBeLessThan(90000)
})
