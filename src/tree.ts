import { blade, foliage } from './botany'
import {
  Color, Group, InstancedMesh, MeshStandardMaterial, Object3D, DoubleSide, Vector3,
  OctahedronGeometry, MeshBasicMaterial,
} from 'three'

// Blossom centres and spread in the same 440 px guide as art/models/tree.py.
const crowns = [
  [91,217,33], [143,204,38], [193,205,36], [275,178,31], [318,181,34],
  [355,195,25], [159,142,42], [193,143,36], [230,155,32], [234,100,38],
  [276,95,34], [310,114,29], [343,130,24],
]

export function createTree(wood: Group) {
  let state = 17
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647
  const count = 900
  const petals = new InstancedMesh(
    blade(false),
    new MeshStandardMaterial({ emissive: 0x28031a, vertexColors: true, side: DoubleSide }),
    count * 5,
  )
  const hearts = new InstancedMesh(
    new OctahedronGeometry(1), new MeshBasicMaterial({ color: 0xffdf83 }), count,
  )
  const { leaves, place } = foliage(count / 2)
  const petal = new Object3D()
  const color = new Color()
  for (let i = 0; i < count; i++) {
    const [x, y, w] = crowns[i % crowns.length]
    const angle = random() * Math.PI * 2
    const r = Math.sqrt(random()) * (1 + 0.16 * Math.sin(angle * 5 + x))
    const depth = random() * 0.58 - 0.2
    const center = new Vector3(
      (x - 220 + w * r * Math.cos(angle)) / 56,
      (314 - y + w * 0.57 * r * Math.sin(angle)) / 56,
      depth,
    )
    const size = 0.023 + random() * 0.047 + depth * 0.078
    color.setHSL(0.91 + random() * 0.07, 0.83, 0.48 + random() * 0.26 + depth * 0.47)
    if (i % 2 === 0) place(i / 2, center, angle, size)
    for (let j = 0; j < 5; j++) {
      const a = (j * 2 * Math.PI) / 5 + angle
      petal.position.copy(center)
      petal.scale.setScalar(size)
      petal.rotation.set(0.14 + 0.55 * Math.sin(i), 0.58 * Math.cos(7 * i), a)
      petal.updateMatrix()
      petals.setMatrixAt(i * 5 + j, petal.matrix)
      petals.setColorAt(i * 5 + j, color)
    }
    petal.position.copy(center)
    petal.position.z += size * 0.25
    petal.scale.setScalar(size * 0.36)
    petal.updateMatrix()
    hearts.setMatrixAt(i, petal.matrix)
  }
  wood.add(petals, hearts, leaves)
  return Object.assign(wood, { petals, hearts, leaves })
}
