import {
  Group, InstancedMesh, MeshBasicMaterial, Object3D, PlaneGeometry,
  SphereGeometry,
} from 'three'

export function createNight() {
  const sky = new Group()
  const point = new Object3D()
  const stars = new InstancedMesh(
    new PlaneGeometry(1, 1),
    new MeshBasicMaterial({ color: 0xfff6df, transparent: true, opacity: 0.68 }),
    380,
  )
  for (let i = 0; i < stars.count; i++) {
    point.position.set(10 * Math.sin(i * 73.2), 0.65 + 6 * ((i * 0.618) % 1), -3)
    point.rotation.z = Math.PI / 4
    point.scale.setScalar(0.009 + 0.024 * Math.cos(i * 71) ** 8)
    point.updateMatrix()
    stars.setMatrixAt(i, point.matrix)
  }
  const drift = new InstancedMesh(
    new SphereGeometry(1, 6, 3),
    new MeshBasicMaterial({ color: 0xffaccf }), 24,
  )
  sky.add(stars, drift)
  function animate(t: number) {
    for (let i = 0; i < drift.count; i++) {
      const f = (i * 0.618 + t * (0.09 + (i % 4) * 0.012)) % 1
      const a = t * 1.6 + i * 31
      const x = 2.35 * Math.sin(17 * i) + f * 1.2 + Math.sin(a) * 0.27
      point.position.set(x, (1 - f) * (3.9 - Math.abs(x) * 0.64), 0.8 + Math.cos(i))
      point.rotation.set(a, a * 0.4, Math.sin(a) * 1.2)
      point.scale.set(0.063, 0.029, 0.008).multiplyScalar(Math.sin(f * Math.PI))
      point.updateMatrix()
      drift.setMatrixAt(i, point.matrix)
    }
    drift.instanceMatrix.needsUpdate = true
  }
  return { sky, animate }
}
