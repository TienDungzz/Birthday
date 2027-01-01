import { createNight } from './night'
import { loadSeed } from './kernel'
import './style.css'
import {
  DirectionalLight,
  HemisphereLight,
  OrthographicCamera,
  Scene,
  WebGLRenderer,
  PointLight,
  NormalBlending,
  InstancedMesh,
  Object3D,
  MeshBasicMaterial,
  OctahedronGeometry,
} from 'three'
import { createSeed, framing, ground, halo, plantingPose } from './scene'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import treeUrl from './tree.glb?url'
import { createTree } from './tree'

const main = document.querySelector('main')!
const action = document.querySelector<HTMLButtonElement>('#action')!
const target = document.querySelector<HTMLButtonElement>('#target')!
const output = document.querySelector('output')!
const renderer = new WebGLRenderer({ alpha: true, antialias: true })
main.append(renderer.domElement)
const scene = new Scene()
const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 80)
const [wood, seed] = await Promise.all([
  new GLTFLoader().loadAsync(treeUrl),
  loadSeed().catch((error) => {
    console.warn('Using procedural seed', error)
    return createSeed()
  }),
])
main.dataset.model = seed.name || 'fallback'
const key = new DirectionalLight(0xffedc9, 3)
key.position.set(4, 5, 3)
const glow = new PointLight(0xffbc34, 3, 3)
glow.position.set(0, 0.42, 0.39)
const soil = ground()
const aura = halo()
aura.scale.set(2.1, 2.9, 1)
aura.position.set(0, 1.38, -0.52)
const pool = halo()
pool.scale.set(1.6, 0.42, 1)
pool.position.set(0, 0.07, 0.5)
scene.add(aura, pool)
const sparks = new InstancedMesh(
  new OctahedronGeometry(0.014),
  new MeshBasicMaterial({ color: 0xffec92 }),
  120,
)
scene.add(key, new HemisphereLight(0xfff5ef, 0xffbe82, 1.35), seed, glow, soil, sparks)
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const params = new URLSearchParams(location.search)
output.hidden = !params.has('qa')
let bloom = params.get('view') === 'bloom'
const tree = createTree(wood.scene)
// Use the existing radial texture for a soft contact shadow and warm reflected light.
const contact = halo()
contact.material.blending = NormalBlending
contact.material.color.setHex(0x150d22)
contact.material.opacity = 0.95
contact.position.set(-0.16, -0.22, -1.3)
contact.scale.set(4.4, 0.95, 1)
const reflected = halo()
reflected.position.set(0.07, 0.51, 0.94)
reflected.scale.set(1.56, 2.36, 1)
reflected.material.opacity = 0.29
tree.add(contact, reflected)
const night = createNight()
scene.add(night.sky)
scene.add(tree)
let tilt = 0
let started: number | undefined
let distance = Number(bloom)

function frameCamera() {
  const aspect = main.clientWidth / main.clientHeight
  const near = framing(aspect, false)
  const far = framing(aspect, true)
  const height = near.height + (far.height - near.height) * distance
  const width = height * aspect
  const center = height * 0.2

  camera.left = -width / 2
  camera.right = width / 2
  camera.top = height / 2
  camera.bottom = -height / 2
  camera.position.set(0, center + 2, 12)
  camera.lookAt(0, center, 0)
  camera.updateProjectionMatrix()
}

function resize() {
  frameCamera()
  const w = main.clientWidth
  const h = main.clientHeight
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
  renderer.setSize(w, h)
  draw(performance.now())
}

const spark = new Object3D()
function draw(time: number) {
  const t = reduced.matches ? 0 : time / 1000
  animatePlant(time, t)
  if (bloom) night.animate(t)
  for (let i = 0; i < sparks.count; i++) {
    const rise = (i * 0.618 + t * 0.12) % 1
    const radius = (bloom ? 3 : 1) * (0.42 + 0.59 * Math.sin(i * 31) ** 2)
    spark.position.set(radius * Math.cos(i * 23 + t * 0.3), rise * (bloom ? 4.6 : 2.6), Math.sin(i * 2))
    spark.scale.setScalar(Math.sin(rise * Math.PI) * 1.45)
    spark.updateMatrix()
    sparks.setMatrixAt(i, spark.matrix)
  }
  sparks.instanceMatrix.needsUpdate = true
  renderer.render(scene, camera)
  if (!output.hidden) measure(time)
}

let last = 0
const intervals: number[] = []
function measure(time: number) {
  const { calls, triangles } = renderer.info.render
  if (last && time > last) intervals.push(time - last)
  last = time
  if (intervals.length > 120) intervals.shift()
  const sorted = [...intervals].sort((a, b) => a - b)
  const p95 = sorted[Math.floor(sorted.length * 0.95)] ?? 0
  output.textContent = calls + ' calls · ' + triangles + ' triangles · p95 ' + p95.toFixed(1) + ' ms'
}

function animatePlant(time: number, t: number) {
  if (bloom) return
  const elapsed = started === undefined ? 0 : (time - started) / 1000
  const { fall, lift, distance: zoom, growth, flowers } = plantingPose(elapsed)
  seed.rotation.y = t * 0.48 + tilt + fall * Math.PI
  seed.rotation.z = 0.16 * Math.sin(t) * (1 - fall)
  seed.position.y = (1.48 + 0.065 * Math.sin(t * 2)) * (1 - fall) + lift - fall * 0.24
  seed.scale.setScalar(1 - 0.83 * fall)
  seed.visible = fall < 1
  aura.position.y = seed.position.y
  aura.material.opacity = 1 - fall
  glow.intensity = 3 + 5 * Math.sin(Math.PI * fall)
  if (started === undefined) return
  distance = zoom
  frameCamera()
  tree.visible = growth > 0
  tree.scale.setScalar(growth)
  const { petals, hearts, leaves } = tree
  leaves.count = Math.floor(leaves.instanceMatrix.count * Math.max(0, growth * 3 - 2))
  petals.count = 5 * Math.floor(flowers * petals.instanceMatrix.count / 5)
  hearts.count = petals.count / 5
  if (flowers === 1 || reduced.matches) {
    tree.scale.setScalar(1)
    petals.count = petals.instanceMatrix.count
    hearts.count = hearts.instanceMatrix.count
    leaves.count = leaves.instanceMatrix.count
    update(true)
    action.focus({ preventScroll: true })
  }
}

function update(showTree: boolean) {
  started = undefined
  bloom = showTree
  distance = Number(bloom)
  frameCamera()
  tree.visible = bloom
  night.sky.visible = bloom
  soil.visible = !bloom
  key.color.setHex(bloom ? 0xd4dfff : 0xffedc9)
  seed.visible = !bloom
  aura.visible = !bloom
  glow.intensity = bloom ? 0.85 : 3
  pool.material.opacity = bloom ? 0.56 : 1
  pool.scale.set(bloom ? 3.8 : 1.6, bloom ? 0.66 : 0.42, 1)
  action.disabled = false
  target.hidden = bloom
  main.dataset.view = bloom ? 'bloom' : 'seed'
  document.querySelector('h1')!.innerHTML = bloom
    ? 'Chúc mừng sinh nhật <i>An</i>'
    : 'Khu vườn <i>điều ước</i>'
  action.textContent = bloom
    ? 'Về hạt giống'
    : (matchMedia('(pointer:coarse)').matches ? 'Chạm' : 'Nhấp') + ' vào hạt để gieo'
  intervals.length = 0
  last = 0
}

target.onclick = action.onclick = () => {
  if (started !== undefined) return
  if (bloom || reduced.matches) {
    update(!bloom)
    draw(performance.now())
  } else {
    started = performance.now()
    main.dataset.view = 'planting'
    target.hidden = true
    action.disabled = true
    action.textContent = 'Đang gieo hạt…'
  }
  action.focus({ preventScroll: true })
}
main.onpointermove = (e) => {
  if (!reduced.matches) tilt = (e.clientX / innerWidth - 0.5) * 1.3
}
function playback() {
  renderer.setAnimationLoop(document.hidden || reduced.matches ? null : draw)
  draw(performance.now())
}
document.addEventListener('visibilitychange', playback)
reduced.onchange = playback
new ResizeObserver(resize).observe(main)
update(bloom)
resize()
playback()
