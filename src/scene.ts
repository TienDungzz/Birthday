import {
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  CanvasTexture,
  AdditiveBlending,
  CatmullRomCurve3,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three'

export function framing(aspect: number, bloom: boolean) {
  // Anchor both views at the same soil patch, 70% down the screen.
  const height = Math.max(bloom ? 8.6 : 6, (bloom ? 6.65 : 2.4) / aspect)
  return { height, width: height * aspect, center: height * 0.2 }
}

export function vine(parent: Group, points: Vector3[], radius: number, color: number) {
  const path = new CatmullRomCurve3(points)
  const tube = new TubeGeometry(path, 28, radius, 7, false)
  parent.add(new Mesh(tube, new MeshBasicMaterial({ color })))
}

function ring(t: number) {
  const radius = 0.46 * Math.sin(Math.PI * t) ** 0.84 * (1.42 - t)
  return new Vector2(radius, (t - 0.5) * 1.75)
}

export function createSeed() {
  const seed = new Group()
  const profile = Array.from({ length: 65 }, (_, i) => ring(i / 64))
  const shell = new LatheGeometry(profile, 64)
  const positions = shell.attributes.position
  for (let i = 0; i < positions.count; i++) {
    const t = positions.getY(i) / 1.75 + 0.5
    positions.setX(i, positions.getX(i) + 0.19 * t ** 4)
  }
  shell.computeVertexNormals()
  seed.add(
    new Mesh(
      shell,
      new MeshStandardMaterial({
        color: 0xff9b1a,
        metalness: 0.48,
        roughness: 0.26,
        emissive: 0x9d3903,
      }),
    ),
  )
  for (let i = 0; i < 9; i++) {
    const points = profile.map(({ x: r, y }, j) => {
      const t = j / 64,
        a = (i * 2 * Math.PI) / 9 + t * 1.7
      return new Vector3(r * Math.sin(a) + 0.19 * t ** 4, y, r * Math.cos(a))
    })
    vine(seed, points, 0.012, 0xffe69a)
  }
  vine(
    seed,
    [
      new Vector3(0.18, 0.86, 0),
      new Vector3(0.21, 0.98, 0),
      new Vector3(0.13, 1.05, 0),
      new Vector3(0.06, 1, 0),
    ],
    0.016,
    0xffd77d,
  )
  seed.position.y = 1.48
  return seed
}

export function ground() {
  const geometry = new SphereGeometry(1, 90, 44)
  const p = geometry.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i)
    const noise = Math.sin(x * 63 + z * 37) * Math.cos(z * 81 - x * 23)
    const r = Math.hypot(x, z)
    p.setXYZ(
      i,
      x * (1 + noise * 0.045),
      p.getY(i) * 0.1 + noise * 0.06 - 0.14 * Math.exp(-r * r * 9),
      z * 0.75,
    )
  }
  geometry.computeVertexNormals()
  const soil = new Mesh(geometry, new MeshStandardMaterial({ color: 0x49260f, flatShading: true }))
  soil.position.y = -0.035
  return soil
}

export function halo() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  gradient.addColorStop(0, '#ffbb40')
  gradient.addColorStop(0.45, '#ff920040')
  gradient.addColorStop(1, '#ff980000')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 128, 128)
  return new Sprite(
    new SpriteMaterial({
      map: new CanvasTexture(canvas),
      blending: AdditiveBlending,
      depthWrite: false,
    }),
  )
}

// Seconds since activation. The seed disappears below the soil before growth starts.
export function plantingPose(seconds: number) {
  const ease = (value: number) => {
    const x = Math.min(1, Math.max(0, value))
    return x * x * (3 - 2 * x)
  }
  const fall = ease(seconds / 1.15)
  const growth = ease((seconds - 1.15) / 1.75)
  return {
    fall,
    lift: 0.23 * Math.sin(Math.PI * ease(seconds / 0.55)),
    distance: ease((seconds - 0.85) / 2.05),
    growth,
    flowers: ease((seconds - 2.35) / 0.95),
  }
}
