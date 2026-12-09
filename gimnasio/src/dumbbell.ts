// Mancuerna de discos en 3D (three.js). Se dibuja en un lienzo fijo del tamaño de la pantalla y se coloca, cuadro a
// cuadro, dentro del rectángulo que le indique la página (setRect), así puede viajar de la portada a los planes.
import {
  ACESFilmicToneMapping,
  BackSide,
  BoxGeometry,
  CanvasTexture,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  RepeatWrapping,
  RingGeometry,
  Scene,
  ShadowMaterial,
  Shape,
  Path,
  Vector2,
  WebGLRenderer,
} from 'three'

export type Rect = { x: number; y: number; w: number; h: number }

const FOV = 30
const DIST = 10
const SIZE = { w: 4.4, h: 2.9 } // lo que ocupa la mancuerna con 4 discos, en unidades del modelo

export function createDumbbell(canvas: HTMLCanvasElement, reduce: boolean) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFSoftShadowMap

  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100)
  camera.position.set(0, 0, DIST)

  // Entorno de estudio: una caja oscura con paneles de luz, para que el cromo y la goma tengan reflejos.
  const env = new Scene()
  env.add(new Mesh(new BoxGeometry(20, 12, 20), new MeshBasicMaterial({ color: 0x26272b, side: BackSide })))
  const panel = (w: number, h: number, x: number, y: number, z: number, k: number) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(k, k, k), side: DoubleSide }))
    m.position.set(x, y, z)
    m.lookAt(0, 0, 0)
    env.add(m)
  }
  panel(8, 3, 0, 5.5, 2, 6)
  panel(3, 6, -8, 1, 3, 3.5)
  panel(3, 6, 8, 1, -2, 2.5)
  panel(10, 1.2, 0, -1, -9, 1.6)
  panel(1.2, 8, 6, 2, 7, 5)
  const pmrem = new PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(env, 0.04).texture

  // placer: se mueve y escala hacia el rectángulo; holder: gira la mancuerna; floor: la sombra, que no gira.
  const placer = new Group()
  scene.add(placer)
  const holder = new Group()
  placer.add(holder)
  const bell = new Group()
  holder.add(bell)

  const sun = new DirectionalLight(0xffffff, 1.6)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 20 })
  sun.shadow.radius = 6
  sun.position.set(0.6, 9, 1.8)
  placer.add(sun)
  const target = new Object3D()
  placer.add(target)
  sun.target = target
  const floor = new Mesh(new PlaneGeometry(14, 14), new ShadowMaterial({ opacity: 0.16 }))
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -1.2
  floor.receiveShadow = true
  placer.add(floor)

  // Texturas hechas en canvas: moleteado del mango, rosca del eje y letras de los discos.
  const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, rep?: [number, number]) => {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    draw(c.getContext('2d')!, w, h)
    const t = new CanvasTexture(c)
    t.wrapS = t.wrapT = RepeatWrapping
    if (rep) t.repeat.set(rep[0], rep[1])
    t.anisotropy = 8
    return t
  }
  const knurl = canvasTex(
    64,
    64,
    (g, w, h) => {
      g.fillStyle = '#777'
      g.fillRect(0, 0, w, h)
      g.strokeStyle = '#000'
      g.lineWidth = 6
      for (let i = -w; i <= w * 2; i += 16) {
        g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke()
        g.beginPath(); g.moveTo(i, h); g.lineTo(i + h, 0); g.stroke()
      }
    },
    [10, 3],
  )
  const thread = canvasTex(
    8,
    64,
    (g, w, h) => {
      for (let y = 0; y < h; y++) {
        const v = Math.round(128 + 127 * Math.sin((y / h) * Math.PI * 8))
        g.fillStyle = `rgb(${v},${v},${v})`
        g.fillRect(0, y, w, 1)
      }
    },
    [1, 6],
  )
  const label = (kg: string) =>
    canvasTex(1024, 1024, (g, w) => {
      g.fillStyle = 'rgba(205,207,212,0.9)'
      g.textAlign = 'center'
      g.textBaseline = 'middle'
      const ring = (text: string, r: number, start: number, size: number, flip: boolean) => {
        g.font = `800 ${size}px Unbounded, system-ui, sans-serif`
        const chars = [...text]
        const step = (size * 0.8) / r
        chars.forEach((ch, i) => {
          const a = start + (i - (chars.length - 1) / 2) * step * (flip ? -1 : 1)
          g.save()
          g.translate(w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r)
          g.rotate(a + (flip ? -Math.PI / 2 : Math.PI / 2))
          g.fillText(ch, 0, 0)
          g.restore()
        })
      }
      ring('GYMSTAR', w * 0.385, -Math.PI / 2, 64, false)
      ring(kg + ' KG', w * 0.385, Math.PI / 2, 64, true)
    })

  const chrome = new MeshStandardMaterial({ color: 0xe9ebef, metalness: 1, roughness: 0.16 })
  const knurled = new MeshStandardMaterial({ color: 0xd7dade, metalness: 1, roughness: 0.38, bumpMap: knurl, bumpScale: 1.2 })
  const threaded = new MeshStandardMaterial({ color: 0xdfe2e6, metalness: 1, roughness: 0.25, bumpMap: thread, bumpScale: 1 })
  const rubber = new MeshStandardMaterial({ color: 0x141518, metalness: 0, roughness: 0.5, envMapIntensity: 0.55 })

  // Todo se modela con el eje en Y (lathe) y holder lo deja horizontal.
  const cyl = (r: number, len: number, mat: MeshStandardMaterial, y = 0) => {
    const m = new Mesh(new CylinderGeometry(r, r, len, 64, 1), mat)
    m.position.y = y
    m.castShadow = true
    bell.add(m)
  }
  cyl(0.15, 1.3, knurled)
  for (const s of [-1, 1]) {
    cyl(0.25, 0.1, chrome, s * 0.7)
    cyl(0.115, 1.02, threaded, s * 1.26)
    cyl(0.125, 0.02, chrome, s * 1.775)
  }

  // Perfil de un disco: borde grueso, cara rebajada, agujero central.
  const plateGeo = (R: number, Th: number) => {
    const h = Th / 2
    const r0 = 0.122, hub = 0.3, lip = 0.12, dip = Math.min(0.035, Th * 0.2)
    const p = [
      [r0, -h + 0.01], [hub, -h + 0.01], [hub + 0.02, -h + dip], [R - lip, -h + dip], [R - lip + 0.03, -h],
      [R - 0.035, -h], [R, -h + 0.035], [R, h - 0.035], [R - 0.035, h],
      [R - lip + 0.03, h], [R - lip, h - dip], [hub + 0.02, h - dip], [hub, h - 0.01], [r0, h - 0.01], [r0, -h + 0.01],
    ].map(([x, y]) => new Vector2(x, y))
    return new LatheGeometry(p, 128)
  }
  const specs: [number, number, string][] = [[0.98, 0.2, '5'], [0.98, 0.2, '5'], [0.84, 0.17, '2.5'], [0.72, 0.14, '2']]
  const END = 1.76
  type Plate = Group & { userData: { home: number; away: number; i: number } }
  const plates: Plate[] = []
  let stack = 0.76
  specs.forEach(([R, Th, kg], i) => {
    const geo = plateGeo(R, Th)
    const face = new MeshStandardMaterial({ map: label(kg), transparent: true, roughness: 0.55, metalness: 0, depthWrite: false })
    const dip = Math.min(0.035, Th * 0.2)
    const home = stack + Th / 2
    stack += Th + 0.004
    for (const s of [-1, 1]) {
      const g = new Group() as Plate
      const body = new Mesh(geo, rubber)
      body.castShadow = true
      g.add(body)
      g.add(new Mesh(new CylinderGeometry(0.3, 0.3, Th - 0.015, 64, 1, true), chrome))
      for (const side of [-1, 1]) {
        const hubFace = new Mesh(new RingGeometry(0.122, 0.3, 64), chrome)
        hubFace.rotation.x = -side * (Math.PI / 2)
        hubFace.position.y = side * (Th / 2 - 0.009)
        g.add(hubFace)
      }
      const lab = new Mesh(new CircleGeometry(R - 0.02, 96), face)
      lab.rotation.x = s > 0 ? -Math.PI / 2 : Math.PI / 2
      lab.position.y = s * (Th / 2 - dip + 0.002)
      if (s < 0) lab.rotation.z = Math.PI
      g.add(lab)
      g.userData = { home: s * home, away: s * (END + 1.6 + i * 0.25), i }
      g.position.y = g.userData.away
      g.scale.setScalar(0.001)
      bell.add(g)
      plates.push(g)
    }
  })

  // Tuerca estrella que aprieta los discos.
  const star = new Shape()
  for (let k = 0; k <= 12; k++) {
    const a = (k / 12) * Math.PI * 2
    const r = k % 2 ? 0.2 : 0.3
    if (k) star.lineTo(Math.cos(a) * r, Math.sin(a) * r)
    else star.moveTo(Math.cos(a) * r, Math.sin(a) * r)
  }
  star.holes.push(new Path().absarc(0, 0, 0.115, 0, Math.PI * 2, true))
  const nutGeo = new ExtrudeGeometry(star, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 3, curveSegments: 24 })
  nutGeo.rotateX(-Math.PI / 2)
  nutGeo.translate(0, -0.05, 0)
  const nuts = [-1, 1].map(() => {
    const n = new Mesh(nutGeo, chrome)
    n.castShadow = true
    bell.add(n)
    return n
  })

  const homeOf = (n: number) => specs.slice(0, n).reduce((a, [, Th]) => a + Th + 0.004, 0.76)
  let loaded = 3
  let nutX = homeOf(loaded)
  const placePlates = (snap: boolean) => {
    const k = snap || reduce ? 1 : 0.14
    for (const p of plates) {
      const on = p.userData.i < loaded
      const t = on ? p.userData.home : p.userData.away
      p.position.y += (t - p.position.y) * k
      const sc = on ? 1 : 0.001
      p.scale.setScalar(p.scale.x + (sc - p.scale.x) * (on ? Math.min(1, k * 1.6) : k))
      p.visible = p.scale.x > 0.01
    }
    nutX += (homeOf(loaded) + 0.06 - nutX) * k
    nuts[0].position.y = -nutX
    nuts[1].position.y = nutX
    nuts[0].rotation.y = nutX * 14
    nuts[1].rotation.y = -nutX * 14
  }
  placePlates(true)

  let ry = -0.6
  let rx = 0.32
  let spin = 0
  let rect: Rect | null = null
  let vw = 1
  let vh = 1
  let dragging = false
  let cleared = false
  let raf = 0

  // El lienzo mide lo que la página le indique (setBox); setRect ubica la mancuerna dentro de él.
  const setBox = (w: number, h: number) => {
    vw = Math.max(1, Math.round(w))
    vh = Math.max(1, Math.round(h))
    renderer.setSize(vw, vh, false)
    camera.aspect = vw / vh
    camera.updateProjectionMatrix()
  }
  setBox(canvas.clientWidth || 800, canvas.clientHeight || 500)

  const tick = () => {
    raf = requestAnimationFrame(tick)
    if (!rect || rect.w <= 0) {
      if (!cleared) {
        renderer.clear()
        cleared = true
      }
      return
    }
    cleared = false
    placePlates(false)
    if (!dragging && !reduce) ry += 0.0035
    // Píxeles de la pantalla a unidades del mundo en el plano z = 0.
    const k = (2 * DIST * Math.tan((FOV * Math.PI) / 360)) / vh
    placer.position.set((rect.x + rect.w / 2 - vw / 2) * k, -(rect.y + rect.h / 2 - vh / 2) * k, 0)
    placer.scale.setScalar(Math.min(rect.w / SIZE.w, rect.h / SIZE.h) * k)
    holder.rotation.set(rx + spin * 0.12, ry + spin * Math.PI, Math.PI / 2 + Math.sin(ry) * 0.04)
    renderer.render(scene, camera)
  }
  tick()

  return {
    setBox,
    setPlates(n: number) {
      loaded = Math.max(0, Math.min(4, n))
    },
    setRect(r: Rect | null) {
      rect = r
    },
    setSpin(t: number) {
      spin = t
    },
    drag(dx: number, dy: number, active: boolean) {
      dragging = active
      ry += dx * 0.01
      rx = Math.max(-0.3, Math.min(1.1, rx + dy * 0.006))
    },
    dispose() {
      cancelAnimationFrame(raf)
      renderer.dispose()
    },
  }
}

export type Dumbbell = ReturnType<typeof createDumbbell>
