import { BufferGeometry, Float32BufferAttribute, Color, DoubleSide, InstancedMesh,
  MeshStandardMaterial, Object3D, Vector3 } from 'three'

// A folded strip with a tapered base. Petals have a shallow notch at the outer edge.
export function blade(leaf: boolean) {
  const vertices: number[] = []
  const colors: number[] = []
  const indices: number[] = []
  const widths = leaf ? [0.02, 0.4, 0.47, 0.26, 0.01] : [0.05, 0.45, 0.7, 0.68, 0.36]
  widths.forEach((width, i) => {
    const t = i / 4
    for (const side of [-1, 0, 1]) {
      const notch = !leaf && i === 4 && side === 0 ? 0.24 : 0
      const fold = Math.abs(side) * width * (leaf ? -0.36 : 0.35)
      vertices.push(2 * t - notch, side * width, 0.44 * t * t + fold)
      colors.push(0.66 + t * 0.34, 0.21 + t * 0.79, 0.4 + t * 0.6)
    }
    if (i === 0) return
    for (const n of [3 * i - 3, 3 * i - 2]) indices.push(n,n+3,n+1,n+1,n+3,n+4)
  })
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export function foliage(count: number) {
  const leaves = new InstancedMesh(blade(true), new MeshStandardMaterial({
    side: DoubleSide, emissive: 0x101508, roughness: 0.65,
  }), count)
  const leaf = new Object3D()
  const tint = new Color()
  function place(i: number, center: Vector3, angle: number, size: number) {
    leaf.position.copy(center)
    leaf.position.z -= 0.045
    leaf.rotation.set(0.4 * Math.sin(i), 0.25 * Math.cos(i), angle)
    leaf.scale.setScalar(size * 1.9)
    leaf.updateMatrix()
    leaves.setMatrixAt(i, leaf.matrix)
    leaves.setColorAt(i, tint.setHSL(0.18 + 0.08 * Math.sin(i), 0.68, 0.29 + 0.13 * Math.cos(i)))
  }
  return { leaves, place }
}
