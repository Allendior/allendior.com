// Builds a STAND-IN character (public/models/me.glb) until Allen's real
// 3D model is ready. It follows the exact contract Scene.tsx expects:
//   - a camera with an animation clip named "CameraAction" (24 fps)
//   - empties: focus-0 (hero), focus-1…focus-5 (one per résumé chapter), focus-works
//   - meshes whose names contain "eye" (eye-follows-cursor)
// Frame convention: 0 = hero, 50·k = chapter k, last frame = works.
//
// Run:  node scripts/make-placeholder-model.mjs
import * as THREE from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// GLTFExporter's binary path uses FileReader, which Node lacks.
globalThis.FileReader = class {
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = buf
      this.onloadend?.()
    })
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((buf) => {
      this.result = `data:${blob.type};base64,${Buffer.from(buf).toString('base64')}`
      this.onloadend?.()
    })
  }
}

const FPS = 24
const FRAMES_PER_NODE = 50

const mat = (color, opts = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0, ...opts })

const SKIN = mat('#c4896a', { roughness: 0.6 })
const HAIR = mat('#16110e', { roughness: 0.8 })
const JACKET = mat('#2c2f52', { roughness: 0.75 })
const SHIRT = mat('#e8dcc8', { roughness: 0.7 })
const WHITE = mat('#f6f2ea', { roughness: 0.3 })
const INK = mat('#120f0c', { roughness: 0.2 })
const GOLD = mat('#c9a84c', { roughness: 0.35, metalness: 0.6 })

const root = new THREE.Group()
root.name = 'allen-standin'

function add(geo, material, name, pos, scale) {
  const m = new THREE.Mesh(geo, material)
  m.name = name
  m.position.set(...pos)
  if (scale) m.scale.set(...scale)
  root.add(m)
  return m
}

// ── Body ──
add(new THREE.CylinderGeometry(0.27, 0.32, 0.5, 48), JACKET, 'torso', [0, 0.25, 0], [1, 1, 0.78])
const shoulders = add(new THREE.CapsuleGeometry(0.1, 0.4, 12, 32), JACKET, 'shoulders', [0, 0.49, 0], [1, 1, 0.8])
shoulders.rotation.z = Math.PI / 2
add(new THREE.CylinderGeometry(0.1, 0.13, 0.06, 32), SHIRT, 'collar', [0, 0.58, 0.01])
add(new THREE.CylinderGeometry(0.07, 0.08, 0.14, 32), SKIN, 'neck', [0, 0.62, 0])

// ── Head ──
const HEAD = new THREE.Vector3(0, 0.82, 0)
add(new THREE.SphereGeometry(0.2, 64, 48), SKIN, 'head', HEAD.toArray(), [0.95, 1.1, 1])
add(new THREE.SphereGeometry(0.212, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.42), HAIR, 'hair', [0, 0.86, -0.012], [0.97, 1.12, 1.02])
add(new THREE.SphereGeometry(0.045, 24, 16), SKIN, 'ear-l', [-0.19, 0.81, -0.01], [0.6, 1, 0.8])
add(new THREE.SphereGeometry(0.045, 24, 16), SKIN, 'ear-r', [0.19, 0.81, -0.01], [0.6, 1, 0.8])
add(new THREE.SphereGeometry(0.03, 24, 16), SKIN, 'nose', [0, 0.79, 0.198], [0.8, 1, 1])
add(new THREE.CapsuleGeometry(0.008, 0.05, 6, 12), INK, 'mouth', [0, 0.715, 0.18]).rotation.z = Math.PI / 2
for (const sx of [-1, 1]) {
  const brow = add(new THREE.BoxGeometry(0.06, 0.012, 0.012), HAIR, `brow-${sx < 0 ? 'l' : 'r'}`, [sx * 0.07, 0.885, 0.178])
  brow.rotation.z = sx * -0.12
}

// Eyes: the white is the mesh the scene rotates; the pupil rides along as a child.
for (const [side, sx] of [['L', -1], ['R', 1]]) {
  const eye = add(new THREE.SphereGeometry(0.034, 32, 24), WHITE, `eye-${side}`, [sx * 0.068, 0.83, 0.16])
  const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.017, 24, 16), INK)
  pupil.name = `pupil-${side}`
  pupil.position.set(0, 0, 0.026)
  pupil.scale.set(1, 1, 0.55)
  eye.add(pupil)
}

// ── Chapter stickers (one per résumé entry) ──
// Colours hint at the chapter; your real stickers will replace these.
const STICKERS = [
  { name: 'roots', color: '#e8913a', pos: [-0.115, 0.745, 0.158], surface: 'head' },     // Dhanana · Ghanghas
  { name: 'kelowna', color: '#3aa7a3', pos: [0.05, 0.915, 0.172], surface: 'head' },     // Okanagan
  { name: 'beaver', color: '#8b5a2b', pos: [0.125, 0.74, 0.152], surface: 'head' },      // Beaver Computing
  { name: 'agents', color: '#c9a84c', pos: [-0.13, 0.34, 0.238], surface: 'body' },      // Dior HQ · Argo
  { name: 'now', color: '#d9534f', pos: [0.14, 0.4, 0.232], surface: 'body' },           // building now
]

const Y = new THREE.Vector3(0, 1, 0)
const stickerNormals = []
STICKERS.forEach((s, i) => {
  const p = new THREE.Vector3(...s.pos)
  const n =
    s.surface === 'head'
      ? p.clone().sub(HEAD).normalize()
      : new THREE.Vector3(p.x, 0, p.z).normalize().add(new THREE.Vector3(0, 0.12, 0)).normalize()
  stickerNormals.push(n)
  const g = new THREE.Group()
  g.name = `sticker-${i + 1}-${s.name}`
  g.position.copy(p)
  g.quaternion.setFromUnitVectors(Y, n)
  const r = s.surface === 'head' ? 0.042 : 0.055
  const border = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.006, 40), WHITE)
  border.name = `${g.name}-border`
  const face = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.78, r * 0.78, 0.008, 40), mat(s.color, { roughness: 0.35 }))
  face.name = `${g.name}-face`
  const dot = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.22, r * 0.22, 0.01, 24), GOLD)
  dot.name = `${g.name}-mark`
  g.add(border, face, dot)
  root.add(g)
})

// ── Focus anchors (empties) ──
function empty(name, pos) {
  const o = new THREE.Object3D()
  o.name = name
  o.position.copy(pos)
  root.add(o)
  return o
}
empty('focus-0', new THREE.Vector3(0, 0.8, 0.12))
STICKERS.forEach((s, i) => empty(`focus-${i + 1}`, new THREE.Vector3(...s.pos)))
empty('focus-works', new THREE.Vector3(0, 0.62, 0.05))

// ── Camera + CameraAction ──
const camera = new THREE.PerspectiveCamera(24, 16 / 9, 0.05, 100)
camera.name = 'Camera'
root.add(camera)

const keys = [] // { frame, pos, target }
const key = (frame, pos, target) => keys.push({ frame, pos: new THREE.Vector3(...pos), target: new THREE.Vector3(...target) })

// Hero: head and shoulders, face centred.
key(0, [0, 0.76, 2.75], [0, 0.7, 0])

// Chapters: camera sits out along each sticker's normal, shifted right so the
// sticker lands left of centre (the résumé text lives on the right).
const CENTER = new THREE.Vector3(0, 0.62, 0)
STICKERS.forEach((s, i) => {
  const p = new THREE.Vector3(...s.pos)
  const n = stickerNormals[i]
  const right = new THREE.Vector3().crossVectors(Y, n).normalize() // screen-right when looking along -n
  const dist = s.surface === 'head' ? 0.85 : 1.05
  const shift = right.clone().multiplyScalar(s.surface === 'head' ? 0.15 : 0.19)
  const pos = p.clone().addScaledVector(n, dist).add(shift).add(new THREE.Vector3(0, 0.02, 0))
  key((i + 1) * FRAMES_PER_NODE, pos.toArray(), p.clone().add(shift).toArray())
})

const last = STICKERS.length * FRAMES_PER_NODE
key(last + 50, [1.2, 0.95, 1.75], [0.05, 0.62, 0])  // works entrance: pull back, 3/4 view
key(last + 100, [1.9, 0.8, 0.55], [0, 0.62, 0])     // works pan: drift round to the side

// Insert an outward-pushed midpoint between each pair so the camera never cuts through the head.
const full = []
for (let i = 0; i < keys.length; i++) {
  full.push(keys[i])
  const b = keys[i + 1]
  if (!b) break
  const a = keys[i]
  const mid = a.pos.clone().lerp(b.pos, 0.5)
  const dir = mid.clone().sub(CENTER)
  const minDist = Math.max(a.pos.distanceTo(CENTER), b.pos.distanceTo(CENTER)) * 0.92
  if (dir.length() < minDist) mid.copy(CENTER).addScaledVector(dir.normalize(), minDist)
  full.push({ frame: (a.frame + b.frame) / 2, pos: mid, target: a.target.clone().lerp(b.target, 0.5) })
}

const times = []
const posValues = []
const quatValues = []
for (const k of full) {
  camera.position.copy(k.pos)
  camera.lookAt(k.target)
  times.push(k.frame / FPS)
  posValues.push(...k.pos.toArray())
  quatValues.push(...camera.quaternion.toArray())
}
// Rest pose = hero frame.
camera.position.copy(full[0].pos)
camera.lookAt(full[0].target)

const clip = new THREE.AnimationClip('CameraAction', -1, [
  new THREE.VectorKeyframeTrack('Camera.position', times, posValues),
  new THREE.QuaternionKeyframeTrack('Camera.quaternion', times, quatValues),
])

// ── Export ──
const out = resolve(dirname(fileURLToPath(import.meta.url)), '../public/models/me.glb')
mkdirSync(dirname(out), { recursive: true })
new GLTFExporter().parse(
  root,
  (glb) => {
    writeFileSync(out, Buffer.from(glb))
    console.log(`wrote ${out} (${(glb.byteLength / 1024).toFixed(0)} KB, ${full.length} camera keys, ${last + 100} frames)`)
  },
  (err) => {
    console.error(err)
    process.exit(1)
  },
  { binary: true, animations: [clip] }
)
