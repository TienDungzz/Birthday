import { BufferGeometry, Color, Float32BufferAttribute } from 'three'

// Close-up leaves curve along the midrib and carry fine, swept-back veins.
export function youngLeaf() {
  const geometry = new BufferGeometry()
  const points: number[] = []
  const colors: number[] = []
  const faces: number[] = []
  const color = new Color()
  const segments = 56
  for (let i = 0; i <= segments; i++) {
    const u = i / segments
    const width = Math.sin(Math.PI * u ** 1.28) ** 0.78 * 0.5
    for (let j = 0; j <= 16; j++) {
      const v = j / 8 - 1
      const edge = Math.abs(v)
      const midrib = j === 8
      const vein = Math.cos(2 * Math.PI * (u * 7 - edge * 0.85)) ** 16
      const ripple = 0.034 * Math.sin(19 * u + v) * edge
      points.push(2 * u, width * v + 0.13 * Math.sin(u * Math.PI),
        0.3 * Math.sin(u * 2.9) + ripple - width * edge * 0.32 + (midrib ? .018 : 0))
      color.setHSL(.26 - u * .056, .79, midrib ? .58 : .23 + .15 * u + .09 * vein + .08 * edge)
      colors.push(color.r, color.g, color.b)
      const n = i * 17 + j
      if (i && j) faces.push(n-18, n-1, n-17, n-17, n-1, n)
    }
  }
  geometry.setIndex(faces)
  geometry.setAttribute('position', new Float32BufferAttribute(points, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  geometry.computeVertexNormals()
  return geometry
}
