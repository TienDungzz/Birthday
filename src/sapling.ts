import {
  CatmullRomCurve3, DoubleSide, Group, Mesh, MeshStandardMaterial,
  TubeGeometry, Vector3, InstancedMesh, SphereGeometry, Object3D,
} from 'three'
import { youngLeaf } from './youngLeaf'
import { ease, type plantingPose } from './growth'

type Pose = ReturnType<typeof plantingPose>

export function createSapling() {
  const group = new Group()
  const path = new CatmullRomCurve3([
    new Vector3(0,-0.06,0), new Vector3(-0.08,0.68,0),
    new Vector3(0.08,1.32,0), new Vector3(-0.06,2.09,0),
  ])
  const stem = new Mesh(new TubeGeometry(path, 64, 0.036, 8),
    new MeshStandardMaterial({ color: 0x71a431 }))
  const shape = youngLeaf()
  const leaves = Array.from({ length: 10 }, (_, i) => {
    const leaf = new Mesh(shape, new MeshStandardMaterial({
      color: i % 2 ? 0xf1ffdd : 0xffffff, emissive: 0x112501, side: DoubleSide, vertexColors: true,
    }))
    group.add(leaf)
    return leaf
  })
  group.add(stem)
  function grow(p: Pose, time: number) {
    group.visible = p.sprout > 0 && p.trunk < 0.37
    if (!group.visible) return
    const height = (0.51 * p.sprout + 0.49 * p.sapling)
    stem.geometry.setDrawRange(0, Math.ceil(height * 64) * 48)
    const fade = 1 - ease(p.trunk / 0.37)
    group.scale.set(fade, 1, fade)
    leaves.forEach((leaf, i) => {
      const pair = Math.floor(i / 2)
      const side = i % 2 ? 1 : -1
      const node = 0.47 + 0.126 * pair - (pair ? (i % 2) * 0.051 : 0)
      const open = ease((height - node + 0.105) / 0.14)
      leaf.visible = open > 0
      leaf.position.copy(path.getPointAt(Math.min(height, node)))
      leaf.rotation.set(0.27 * Math.sin(time + i), side * (pair % 3) * 0.31,
        Math.PI / 2 - side * (open * 1.21 - pair * 0.07 + 0.19 * Math.sin(i * 2) + Math.sin(time * 2 + i) * 0.05))
      leaf.scale.setScalar(open * (0.42 - pair * 0.039) * fade)
    })
  }
  return { group, grow }
}

export function createBuds(hearts: InstancedMesh) {
  const buds = new InstancedMesh(new SphereGeometry(1, 6, 4),
    new MeshStandardMaterial({ color: 0xff789f, emissive: 0x741435 }), 180)
  const bud = new Object3D()
  for (let i = 0; i < buds.count; i++) {
    hearts.getMatrixAt(i * 5, bud.matrix)
    bud.position.setFromMatrixPosition(bud.matrix)
    bud.rotation.z = Math.sin(i) * 0.63
    bud.scale.set(0.042, 0.072, 0.042)
    bud.updateMatrix()
    buds.setMatrixAt(i, bud.matrix)
  }
  return buds
}

// Collapse lateral growth towards the trunk first, then spread the branch tips.
export function rigWood(wood: Group) {
  const spread = { value: 1 }
  wood.traverse(part => {
    if (!(part instanceof Mesh)) return
    const mat = part.material as MeshStandardMaterial
    mat.onBeforeCompile = shader => {
      shader.uniforms.spread = spread
      shader.vertexShader = 'uniform float spread;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>', `
        vec3 transformed = position;
        float h = position.y;
        float axis = 0.62 * smoothstep(1.1,1.8,h) - 0.39 * smoothstep(1.8,2.5,h)
                   + 0.72 * smoothstep(2.6,3.1,h);
        float lateral = smoothstep(.1,.7,abs(position.x-axis)) * smoothstep(.52,1.2,h);
        float reach = mix(.018,1.,spread);
        transformed.x = mix(position.x,axis+(position.x-axis)*reach,lateral);
        transformed.z *= mix(1.,reach,lateral);
        `)
    }
  })
  return spread
}
