import { Scene, OrthographicCamera, WebGLRenderer, HemisphereLight, DirectionalLight } from 'three'
import { createStar } from './scene'

const renderer = new WebGLRenderer({ alpha: true, antialias: true })
document.body.append(renderer.domElement)
const scene = new Scene()
const camera = new OrthographicCamera()
camera.position.z = 5
const star = createStar()
const key = new DirectionalLight(0xfff4dc, 3)
key.position.set(-3, 4, 4)
scene.add(star, key, new HemisphereLight(0xffffff, 0xff7799, 1.6))

function draw() {
  renderer.render(scene, camera)
}

function resize() {
  const scale = 3 / Math.min(innerWidth, innerHeight)
  camera.right = innerWidth * scale
  camera.left = -camera.right
  camera.top = innerHeight * scale
  camera.bottom = -camera.top
  camera.updateProjectionMatrix()
  star.position.y = camera.top * 0.12
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.setSize(innerWidth, innerHeight)
  draw()
}
addEventListener('resize', resize)
addEventListener('pointermove', e => {
  star.rotation.y = e.clientX / innerWidth - 0.5
  star.rotation.x = e.clientY / innerHeight - 0.5
  draw()
})
resize()
