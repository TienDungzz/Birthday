import { ExtrudeGeometry, Mesh, MeshStandardMaterial, Shape } from 'three'

export function createStar() {
  const shape = new Shape()
  for (let i = 0; i < 10; i++) {
    const angle = i * Math.PI / 5
    const radius = i % 2 ? 0.49 : 1
    const x = -Math.sin(angle) * radius
    const y = Math.cos(angle) * radius
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()
  return new Mesh(
    new ExtrudeGeometry(shape, { depth: 0.2, bevelSize: 0.08, bevelThickness: 0.1 }).center(),
    new MeshStandardMaterial({ color: 0xffbd57, roughness: 0.32 })
  )
}
