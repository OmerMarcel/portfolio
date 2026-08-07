import * as THREE from 'three'

type HeroSceneOptions = {
  canvas: HTMLCanvasElement
}

export function mountHeroScene({ canvas }: HeroSceneOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio ?? 1, 2))

  const scene = new THREE.Scene()

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
  camera.position.set(0, 0.2, 4.2)

  const ambient = new THREE.AmbientLight(0xffffff, 0.7)
  scene.add(ambient)

  const key = new THREE.DirectionalLight(0xffffff, 1.0)
  key.position.set(2.5, 2.8, 3.2)
  scene.add(key)

  const group = new THREE.Group()
  scene.add(group)

  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.95, 0.28, 220, 24),
    new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      metalness: 0.35,
      roughness: 0.35,
    }),
  )
  group.add(knot)

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.7, 0.035, 12, 240),
    new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      metalness: 0.2,
      roughness: 0.35,
      emissive: 0x0b1220,
      emissiveIntensity: 0.45,
    }),
  )
  ring.rotation.x = Math.PI * 0.5
  group.add(ring)

  const starsGeom = new THREE.BufferGeometry()
  const starCount = 900
  const positions = new Float32Array(starCount * 3)
  for (let i = 0; i < starCount; i++) {
    const r = 7 + Math.random() * 18
    const theta = Math.random() * Math.PI * 2
    const y = (Math.random() - 0.5) * 10
    positions[i * 3 + 0] = Math.cos(theta) * r
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = Math.sin(theta) * r
  }
  starsGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const stars = new THREE.Points(
    starsGeom,
    new THREE.PointsMaterial({
      size: 0.018,
      color: 0xffffff,
      opacity: 0.7,
      transparent: true,
      depthWrite: false,
    }),
  )
  scene.add(stars)

  let raf = 0
  let w = 1
  let h = 1
  const resize = () => {
    const rect = canvas.getBoundingClientRect()
    w = Math.max(1, Math.floor(rect.width))
    h = Math.max(1, Math.floor(rect.height))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }

  const onPointerMove = (ev: PointerEvent) => {
    const rect = canvas.getBoundingClientRect()
    const x = ((ev.clientX - rect.left) / rect.width - 0.5) * 2
    const y = ((ev.clientY - rect.top) / rect.height - 0.5) * 2
    group.rotation.y = x * 0.35
    group.rotation.x = -y * 0.2
  }

  const clock = new THREE.Clock()
  const tick = () => {
    const t = clock.getElapsedTime()
    knot.rotation.y += 0.006
    knot.rotation.x += 0.003
    ring.rotation.z = t * 0.22
    stars.rotation.y = t * 0.02
    renderer.render(scene, camera)
    raf = window.requestAnimationFrame(tick)
  }

  const ro = new ResizeObserver(() => resize())
  ro.observe(canvas)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  resize()
  tick()

  return () => {
    window.cancelAnimationFrame(raf)
    window.removeEventListener('pointermove', onPointerMove)
    ro.disconnect()

    renderer.dispose()
    starsGeom.dispose()
    ;(stars.material as THREE.Material).dispose()
    ;(knot.geometry as THREE.BufferGeometry).dispose()
    ;(knot.material as THREE.Material).dispose()
    ;(ring.geometry as THREE.BufferGeometry).dispose()
    ;(ring.material as THREE.Material).dispose()
  }
}
