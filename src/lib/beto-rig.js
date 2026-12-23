// Beto, the parts model (assets/beto/beto.glb), rigged at load time like a
// game character. The file is 62 named rigid parts with no skeleton; this
// hangs each part on a joint (hips, spine, neck, head, shoulders, elbows,
// wrists, hips, knees) so poses only turn joints and no part ever deforms.
// Moods are target poses Beto eases into on springs, with breathing, blinks,
// an antenna spring and visor expressions layered on top.
//
//   const beto = makeBeto(gltf)        // one per stage, from one loaded file
//   beto.set('wave')                   // stand, sit, sleep, wave, point, think, happy, tv, talk, listen, dangle, ask, shrug
//   beto.update(dt, t, { look })       // every frame
import * as THREE from 'three'

// Chrome before 99 has no roundRect, and Android 11 kiosks ship Chrome 91.
const C2D = globalThis.CanvasRenderingContext2D?.prototype
if (C2D && !C2D.roundRect) {
  C2D.roundRect = function (x, y, w, h, r = 0) {
    r = Math.min(+r || 0, w / 2, h / 2)
    this.moveTo(x + r, y)
    this.arcTo(x + w, y, x + w, y + h, r)
    this.arcTo(x + w, y + h, x, y + h, r)
    this.arcTo(x, y + h, x, y, r)
    this.arcTo(x, y, x + w, y, r)
    this.closePath()
  }
}

// Pivots in the model's own units (height 1.018, feet at y 0, facing +z, his
// left at +x), measured from the part bounds.
const JOINTS = {
  hips: [null, 0, 0.25, 0],
  spine: ['hips', 0, 0.28, 0],
  neck: ['spine', 0, 0.53, 0],
  head: ['neck', 0, 0.575, 0],
  antenna: ['head', 0.03, 0.895, -0.03],
  armL: ['spine', 0.188, 0.468, 0],
  elbowL: ['armL', 0.208, 0.392, 0.004],
  wristL: ['elbowL', 0.234, 0.262, 0.012],
  armR: ['spine', -0.188, 0.468, 0],
  elbowR: ['armR', -0.208, 0.392, 0.004],
  wristR: ['elbowR', -0.234, 0.262, 0.012],
  thighL: ['hips', 0.066, 0.218, 0],
  kneeL: ['thighL', 0.078, 0.178, 0.006],
  thighR: ['hips', -0.066, 0.218, 0],
  kneeR: ['thighR', -0.078, 0.178, 0.006],
}
// Which joint carries each part, by part name.
function jointFor(name) {
  if (/^antenna/.test(name)) return 'antenna'
  if (/^(head|visor_bezel|visor|eye_bar|neck_collar)$/.test(name)) return 'head'
  if (/^neck/.test(name)) return 'neck'
  if (/^(torso|waist)$/.test(name)) return 'spine'
  if (name === 'pelvis') return 'hips'
  const side = name.endsWith('_L') || /_L\d$/.test(name) ? 'L' : name.endsWith('_R') || /_R\d$/.test(name) ? 'R' : null
  if (!side) return 'spine'
  if (/^(shoulder_|upper_arm_|shoulder_band_|elbow_band_)/.test(name)) return `arm${side}`
  if (/^(elbow_|forearm)/.test(name)) return `elbow${side}`
  if (/^(wrist_|palm_|finger_|thumb_)/.test(name)) return `wrist${side}`
  if (/^(hip_|hip_band_|thigh_)/.test(name)) return `thigh${side}`
  return `knee${side}` // knee, shin, ankle bands, cuff, boot, boot dome
}

const MODEL_H = 1.018
export const HEIGHT = 2 // world height of a standing Beto

// ---- moods ----------------------------------------------------------------
// Joint turns in radians, as offsets from rest: [x, y, z]. Beto faces +z:
// x pitches (negative swings a limb forward); for his right arm (-x side) a
// negative z raises it out to his side, for his left arm a positive z does.
const POSES = {
  stand: { face: 'idle' },
  sit: {
    face: 'idle',
    seat: 'ledge',
    joints: { thighR: [-1.55, 0, 0], thighL: [-1.55, 0, 0], kneeR: [1.5, 0, 0], kneeL: [1.5, 0, 0], armR: [-0.3, 0, 0.1], armL: [-0.3, 0, -0.1] },
  },
  sleep: {
    face: 'sleep',
    seat: 'floor',
    joints: { thighR: [-1.5, 0, 0.12], thighL: [-1.5, 0, -0.12], spine: [0.08, 0, 0], head: [0.36, 0, 0.12], armR: [-0.2, 0, 0.12], armL: [-0.2, 0, -0.12], elbowR: [-0.35, 0, 0], elbowL: [-0.35, 0, 0] },
  },
  wave: {
    face: 'smile',
    joints: { armR: [0, 0, -2.5], elbowR: [0, 0, -0.45], head: [0, 0, 0.08] },
    motion: (t, J) => {
      J.elbowR.rotation.z += Math.sin(t * 7) * 0.45
      J.wristR.rotation.z += Math.sin(t * 7 - 0.6) * 0.2
    },
  },
  point: {
    face: 'idle',
    joints: { armR: [0, 0.1, -1.5], elbowR: [0, 0, -0.12], head: [0, -0.32, 0.04], spine: [0, -0.1, 0], armL: [0.08, 0, 0.08] },
    motion: (t, J) => {
      J.armR.rotation.z += Math.sin(t * 2.4) * 0.04
    },
  },
  think: {
    face: 'think',
    joints: { armR: [-0.95, 0.25, 0.3], elbowR: [-2.1, 0, 0.1], wristR: [0.3, 0, 0], head: [0.06, 0.12, 0.14] },
    motion: (t, J) => {
      J.head.rotation.z += Math.sin(t * 1.3) * 0.07
    },
  },
  happy: { face: 'happy', joints: { armR: [0, 0, -0.35], armL: [0, 0, 0.35] } },
  tv: { face: 'tv' },
  // Speaking: a small open-hand gesture and a nod; the visor shows a sound
  // meter driven by the voice (face.level).
  talk: {
    face: 'talk',
    joints: { armR: [-0.35, 0, -0.18], elbowR: [-0.7, 0, 0], armL: [-0.2, 0, 0.12], head: [0.04, 0, 0] },
    motion: (t, J) => {
      J.head.rotation.x += Math.sin(t * 3.1) * 0.035
      J.elbowR.rotation.x += Math.sin(t * 2.2) * 0.12
    },
  },
  // Listening: head tilted towards the visitor, the visor shows a mic level.
  listen: {
    face: 'listen',
    joints: { head: [0.05, 0, -0.16], armL: [0, 0, 0.12], armR: [0, 0, -0.12] },
  },
  // The desktop companion (RFC 2280 §3.3). Held up while someone drags him:
  // arms up, legs loose and swinging, head back. The antenna spring follows.
  dangle: {
    face: 'idle',
    joints: { armR: [0, 0, -2.6], armL: [0, 0, 2.6], elbowR: [0, 0, -0.25], elbowL: [0, 0, 0.25], thighR: [0.1, 0, -0.16], thighL: [-0.08, 0, 0.16], kneeR: [0.35, 0, 0], kneeL: [0.22, 0, 0], head: [-0.16, 0, 0] },
    motion: (t, J) => {
      J.thighR.rotation.x += Math.sin(t * 3.2) * 0.12
      J.thighL.rotation.x -= Math.sin(t * 3.2) * 0.12
    },
  },
  // A hand up, head tilted: he needs an answer or a choice.
  ask: {
    face: 'ping',
    joints: { armR: [-0.15, 0, -1.45], elbowR: [0, 0, -1.35], wristR: [0, 0, 0.1], head: [0.04, 0, -0.14], armL: [0, 0, 0.1] },
    motion: (t, J) => {
      J.wristR.rotation.z += Math.sin(t * 5) * 0.12
    },
  },
  // Palms up: he cannot reach the office.
  shrug: {
    face: 'offline',
    joints: { armR: [-0.25, 0, -0.45], armL: [-0.25, 0, 0.45], elbowR: [-1.2, 0, 0], elbowL: [-1.2, 0, 0], head: [0.14, 0, 0.1] },
    motion: (t, J) => {
      const k = Math.max(0, Math.sin(t * 2.2)) * 0.06
      J.armR.rotation.z -= k
      J.armL.rotation.z += k
    },
  },
}

// ---- the visor -----------------------------------------------------------
// The model's own eye bar is the idle face. Other expressions and TV content
// are drawn on a transparent canvas laid over the visor glass.
function makeFace(model, head, sx) {
  const eye = model.getObjectByName('eye_bar')
  const visor = model.getObjectByName('visor')
  visor.material = visor.material.clone()
  eye.material = eye.material.clone()
  const visorGlow = visor.material.emissive.clone()
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 310
  const g = c.getContext('2d')
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  const box = new THREE.Box3().setFromObject(visor)
  const size = box.getSize(new THREE.Vector3())
  const centre = box.getCenter(new THREE.Vector3())
  const overlay = new THREE.Mesh(new THREE.PlaneGeometry((size.x / sx) * 0.96, (size.y / sx) * 0.94), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false }))
  head.add(overlay)
  overlay.position.copy(head.worldToLocal(new THREE.Vector3(centre.x, centre.y, box.max.z + 0.012)))
  overlay.renderOrder = 2
  let mode = 'idle'
  let screen = null // a canvas supplied for TV mode
  let blink = 0
  let next = 2.5
  let level = 0 // 0..1, the voice level for the talk and listen faces
  let shown = 0

  const glow = (fn) => {
    g.shadowColor = 'rgba(255,240,220,.95)'
    g.shadowBlur = 24
    g.fillStyle = '#fffaf2'
    g.strokeStyle = '#fffaf2'
    g.lineCap = 'round'
    fn()
    g.shadowBlur = 0
  }
  const pill = (x, y, w, h) => glow(() => {
    g.beginPath()
    g.roundRect(x - w / 2, y - h / 2, w, h, h / 2)
    g.fill()
  })
  const arc = (x, y, r, a0, a1, w) => glow(() => {
    g.lineWidth = w
    g.beginPath()
    g.arc(x, y, r, a0, a1)
    g.stroke()
  })

  function draw(t) {
    g.clearRect(0, 0, 512, 310)
    if (mode === 'tv' && screen) {
      g.drawImage(screen, 0, 0, 512, 310)
    } else if (mode === 'smile') arc(256, 40, 150, Math.PI * 0.25, Math.PI * 0.75, 34)
    else if (mode === 'happy') {
      arc(170, 185, 46, Math.PI * 1.12, Math.PI * 1.88, 26)
      arc(342, 185, 46, Math.PI * 1.12, Math.PI * 1.88, 26)
    } else if (mode === 'think') {
      for (let i = 0; i < 3; i++) {
        const k = 0.5 + 0.5 * Math.sin(t * 5 - i * 0.9)
        g.globalAlpha = 0.35 + 0.65 * k
        pill(166 + i * 90, 160 - k * 12, 40, 40)
      }
      g.globalAlpha = 1
    } else if (mode === 'sleep') {
      pill(180, 172, 96, 16)
      pill(332, 172, 96, 16)
    } else if (mode === 'ping') {
      // One dot with a ring pulsing outward: something needs an answer.
      const k = (t * 0.9) % 1
      pill(256, 158, 56, 56)
      g.globalAlpha = 1 - k
      arc(256, 158, 44 + k * 70, 0, Math.PI * 2, 14)
      g.globalAlpha = 1
    } else if (mode === 'offline') {
      // Two links with a gap between them: the line to the office is down.
      glow(() => {
        g.lineWidth = 22
        g.beginPath()
        g.roundRect(112, 128, 116, 64, 32)
        g.stroke()
        g.beginPath()
        g.roundRect(284, 128, 116, 64, 32)
        g.stroke()
      })
    } else if (mode === 'talk' || mode === 'listen') {
      // Five rounded bars, tallest in the middle: a sound meter, never text.
      const quiet = mode === 'listen' ? 0.55 : 1
      for (let i = 0; i < 5; i++) {
        const mid = 1 - Math.abs(i - 2) * 0.22
        const wob = 0.5 + 0.5 * Math.sin(t * 9 + i * 1.7)
        const h = 26 + (shown * 150 * mid + wob * 18 * shown) * quiet
        pill(136 + i * 60, 160, 34, Math.min(200, h))
      }
    }
    tex.needsUpdate = true
  }

  return {
    set(m, content) {
      mode = m
      if (content) screen = content
      eye.visible = m === 'idle'
      overlay.visible = m !== 'idle'
      visor.material.emissive.copy(visorGlow).multiplyScalar(m === 'sleep' ? 0.35 : 1)
    },
    screen(canvas) {
      screen = canvas
    },
    get mode() {
      return mode
    },
    set level(v) {
      level = Math.max(0, Math.min(1, v || 0))
    },
    tick(t, dt) {
      shown += (level - shown) * Math.min(1, dt * 18)
      if (mode === 'idle') {
        next -= dt
        if (next < 0) {
          blink = 1e-4
          next = 2.5 + Math.random() * 3.5
        }
        if (blink > 0) blink = blink + dt * 7 >= 1 ? 0 : blink + dt * 7
        eye.scale.y = blink > 0 ? Math.max(0.15, 1 - Math.sin(blink * Math.PI)) : 1
      } else draw(t)
    },
  }
}

const ease = (k) => 1 - Math.exp(-k)

export function makeBeto(gltf) {
  const model = gltf.scene.clone(true)
  const root = new THREE.Group()
  const scale = HEIGHT / MODEL_H
  root.scale.setScalar(scale)
  const rig = new THREE.Group() // squash and stretch happen here
  root.add(rig)
  const J = {}
  const pivot = {}
  for (const [name, [parent, x, y, z]] of Object.entries(JOINTS)) {
    const j = new THREE.Group()
    j.name = name
    pivot[name] = new THREE.Vector3(x, y, z)
    j.position.copy(pivot[name]).sub(parent ? pivot[parent] : new THREE.Vector3())
    ;(parent ? J[parent] : rig).add(j)
    J[name] = j
  }
  // Re-parent every part to its joint; part vertices are in model space, so
  // each part is offset by minus its joint's model-space pivot.
  const parts = []
  model.traverse((o) => o.isMesh && parts.push(o))
  for (const p of parts) {
    const jn = jointFor(p.name)
    p.position.sub(pivot[jn])
    p.castShadow = true
    p.material.envMapIntensity = 0.6
    J[jn].add(p)
  }
  root.updateMatrixWorld(true)
  const face = makeFace(rig, J.head, scale)

  const names = Object.keys(J)
  const rest = Object.fromEntries(names.map((n) => [n, J[n].rotation.clone()]))
  const cur = Object.fromEntries(names.map((n) => [n, new THREE.Vector3()]))
  const target = Object.fromEntries(names.map((n) => [n, new THREE.Vector3()]))
  const restSpineY = J.spine.position.y
  const hipY = pivot.thighL.y // seat heights, in model units
  const SEATS = { ledge: -hipY + 0.035, floor: -hipY + 0.082 }
  let mood = 'stand'
  let seat = 0
  let seatTarget = 0
  let motion = null
  const hop = { y: 0, v: 0, squash: 0 }
  const antenna = { a: 0, v: 0, lastY: 0 }

  function set(name, content) {
    const p = POSES[name] ?? POSES.stand
    mood = name
    for (const n of names) target[n].set(0, 0, 0)
    for (const [n, v] of Object.entries(p.joints ?? {})) target[n].set(...v)
    seatTarget = p.seat ? SEATS[p.seat] : 0
    motion = p.motion ?? null
    face.set(p.face ?? 'idle', content)
  }

  function jump(power = 1) {
    if (hop.y < 1e-3) hop.v = 1.25 * power
  }

  function update(dt, t, { look = 0, lookUp = 0, reduce = false } = {}) {
    const k = ease(dt * 9)
    for (const n of names) {
      cur[n].lerp(target[n], k)
      const r = rest[n]
      J[n].rotation.set(r.x + cur[n].x, r.y + cur[n].y, r.z + cur[n].z)
    }
    seat += (seatTarget - seat) * k
    if (!reduce) {
      J.spine.position.y = restSpineY + Math.sin(t * 2.1) * 0.003
      J.head.rotation.y += look * 0.5
      J.head.rotation.x += lookUp * 0.16
      J.spine.rotation.y += look * 0.1
      motion?.(t, J)
      hop.v -= 4.9 * dt
      hop.y = Math.max(0, hop.y + hop.v * dt)
      if (hop.y === 0 && hop.v < 0) {
        if (hop.v < -0.5) hop.squash = Math.min(1, -hop.v * 0.5)
        hop.v = 0
      }
      hop.squash *= 1 - ease(dt * 8)
      const sq = hop.squash * 0.08
      rig.scale.set(1 + sq, 1 - sq, 1 + sq)
      if (hop.y > 0) {
        J.armR.rotation.z -= hop.y * 6
        J.armL.rotation.z += hop.y * 6
      }
      // The antenna is a damped spring that lags vertical movement.
      const y = seat + hop.y
      const vy = (y - antenna.lastY) / Math.max(dt, 1e-3)
      antenna.lastY = y
      antenna.v += (-antenna.a * 70 - antenna.v * 7 + vy * 30) * dt
      antenna.a += antenna.v * dt
      J.antenna.rotation.z = antenna.a * 0.5 + Math.sin(t * 1.7) * 0.03
    }
    rig.position.y = seat + hop.y
    face.tick(t, dt)
  }

  set('stand')
  return {
    root,
    joints: J,
    face,
    set,
    jump,
    update,
    get mood() {
      return mood
    },
    // World-space height of the hips above the feet, for seating on things.
    hipHeight: hipY * scale,
  }
}
