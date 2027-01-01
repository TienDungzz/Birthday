import { Mesh, MeshStandardMaterial, ShaderMaterial } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import url from './seed.glb?url'

// Warm transmitted light at the base and a gilded edge that follows the camera.
const kernel = new ShaderMaterial({
  vertexShader: `
    varying vec3 n;
    varying vec3 p;
    void main() {
      n = normalMatrix * normal;
      p = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }`,
  fragmentShader: `
    varying vec3 n;
    varying vec3 p;
    void main() {
      vec3 normal = normalize(n);
      float edge = pow(1. - abs(normal.z), 2.);
      float sun = max(dot(normal, normalize(vec3(.6,.8,.4))), 0.);
      float fire = exp(-10. * dot(p.xy + vec2(0., .51), p.xy + vec2(0., .51)));
      float shine = pow(max(dot(normal, normalize(vec3(.47,.55,1.))), 0.), 27.);
      vec3 color = mix(vec3(.15,.016,.006), vec3(.93,.27,.045), sun * sun);
      float grain = sin(95. * p.y + 13. * sin(9. * p.x + 7. * p.z));
      color *= 1. + .055 * grain;
      color += fire * vec3(1.42,.49,.028) + edge * vec3(2.,1.,.36) + shine * vec3(.8,.54,.29);
      gl_FragColor = vec4(color,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
})

export async function loadSeed() {
  const { scene } = await new GLTFLoader().loadAsync(url)
  scene.traverse((part) => {
    if (part instanceof Mesh && part.material instanceof MeshStandardMaterial &&
        part.material.name === 'Sunstone') {
      part.material.dispose()
      part.material = kernel
    }
  })
  scene.name = 'blender'
  return scene
}
