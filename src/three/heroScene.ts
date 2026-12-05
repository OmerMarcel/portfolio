import * as THREE from 'three'

type HeroSceneOptions = {
  canvas: HTMLCanvasElement
}

export function mountHeroScene({ canvas }: HeroSceneOptions) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio ?? 1, 2))

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
  camera.position.set(0, 0.15, 5.2)

  const ambient = new THREE.AmbientLight(0xfff4e6, 0.75)
  scene.add(ambient)

  const warmKey = new THREE.DirectionalLight(0xffcf87, 1.5)
  warmKey.position.set(3, 3.2, 3.5)
  scene.add(warmKey)

  const rimLight = new THREE.PointLight(0xd79442, 2.4, 14)
  rimLight.position.set(-2.8, -1.6, 2.5)
  scene.add(rimLight)

  const group = new THREE.Group()
  // Shift slightly right on wide screens so left-aligned hero text stays crisp
  group.position.set(1.25, 0, 0)
  scene.add(group)

  const coreMat = new THREE.MeshStandardMaterial({
    color: 0xd79442,
    metalness: 0.68,
    roughness: 0.28,
    emissive: 0x3b2208,
    emissiveIntensity: 0.45,
  })
  const core = new THREE.Mesh(new THREE.TorusKnotGeometry(0.86, 0.24, 220, 28), coreMat)
  group.add(core)

  const cageMat = new THREE.MeshBasicMaterial({
    color: 0xeab36c,
    wireframe: true,
    transparent: true,
    opacity: 0.22,
  })
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 1), cageMat)
  group.add(cage)

  const ringMat1 = new THREE.MeshStandardMaterial({
    color: 0xd79442,
    metalness: 0.55,
    roughness: 0.3,
    emissive: 0x241404,
    emissiveIntensity: 0.5,
  })
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.025, 14, 220), ringMat1)
  ring1.rotation.x = Math.PI * 0.44
  ring1.rotation.y = Math.PI * 0.16
  group.add(ring1)

  const ringMat2 = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.4,
    roughness: 0.35,
    transparent: true,
    opacity: 0.45,
  })
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.016, 12, 220), ringMat2)
  ring2.rotation.x = -Math.PI * 0.36
  ring2.rotation.z = Math.PI * 0.22
  group.add(ring2)

  // Floating 3D geometric nodes orbiting in space
  const nodeGeom = new THREE.OctahedronGeometry(0.085, 0)
  const nodeMat = new THREE.MeshStandardMaterial({
    color: 0xf4c27a,
    metalness: 0.6,
    roughness: 0.25,
    emissive: 0x52310b,
    emissiveIntensity: 0.6,
  })
  const nodes: Array<{ mesh: THREE.Mesh; radius: number; speed: number; phase: number; yAmp: number }> = []
  for (let i = 0; i < 8; i++) {
    const mesh = new THREE.Mesh(nodeGeom, nodeMat)
    const radius = 1.85 + (i % 3) * 0.35
    const speed = 0.25 + (i % 4) * 0.08
    const phase = (i / 8) * Math.PI * 2
    const yAmp = 0.35 + (i % 2) * 0.25
    group.add(mesh)
    nodes.push({ mesh, radius, speed, phase, yAmp })
  }

  // Warm gold & white starfield particles
  const starsGeom = new THREE.BufferGeometry()
  const starCount = 900
  const positions = new Float32Array(starCount * 3)
  const colors = new Float32Array(starCount * 3)
  const gold = new THREE.Color(0xd79442)
  const white = new THREE.Color(0xf5f5f5)
  for (let i = 0; i < starCount; i++) {
    const r = 6 + Math.random() * 18
    const theta = Math.random() * Math.PI * 2
    const y = (Math.random() - 0.5) * 11
    positions[i * 3 + 0] = Math.cos(theta) * r
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = Math.sin(theta) * r
    const c = i % 3 === 0 ? gold : white
    colors[i * 3 + 0] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
  }
  starsGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  starsGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  const starsMat = new THREE.PointsMaterial({
    size: 0.028,
    vertexColors: true,
    opacity: 0.68,
    transparent: true,
    depthWrite: false,
  })
  const stars = new THREE.Points(starsGeom, starsMat)
  scene.add(stars)

  let raf = 0
  let targetRotX = 0
  let targetRotY = 0
  const resize = () => {
    const rect = canvas.getBoundingClientRect()
    const w = Math.max(1, Math.floor(rect.width))
    const h = Math.max(1, Math.floor(rect.height))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    group.position.x = w < 768 ? 0 : 1.3
    group.position.y = w < 768 ? 0.55 : 0
    group.scale.setScalar(w < 768 ? 0.72 : 1)
  }

  const onPointerMove = (ev: PointerEvent) => {
    if (reducedMotion) return
    const rect = canvas.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = ((ev.clientX - rect.left) / rect.width - 0.5) * 2
    const y = ((ev.clientY - rect.top) / rect.height - 0.5) * 2
    targetRotY = x * 0.42
    targetRotX = -y * 0.25
  }

  const startTime = performance.now()
  const tick = () => {
    const t = (performance.now() - startTime) / 1000
    if (!reducedMotion) {
      core.rotation.y += 0.0055
      core.rotation.x += 0.0025
      cage.rotation.y -= 0.003
      cage.rotation.z += 0.002
      ring1.rotation.z = t * 0.2
      ring2.rotation.y = -t * 0.16
      stars.rotation.y = t * 0.018

      group.rotation.y += (targetRotY - group.rotation.y) * 0.06
      group.rotation.x += (targetRotX - group.rotation.x) * 0.06

      for (const n of nodes) {
        const a = t * n.speed + n.phase
        n.mesh.position.set(
          Math.cos(a) * n.radius,
          Math.sin(a * 1.4) * n.yAmp,
          Math.sin(a) * n.radius,
        )
        n.mesh.rotation.x += 0.02
        n.mesh.rotation.y += 0.015
      }
    }

    renderer.render(scene, camera)
    if (!reducedMotion) {
      raf = window.requestAnimationFrame(tick)
    }
  }

  const ro = new ResizeObserver(() => {
    resize()
    if (reducedMotion) renderer.render(scene, camera)
  })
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
    starsMat.dispose()
    core.geometry.dispose()
    coreMat.dispose()
    cage.geometry.dispose()
    cageMat.dispose()
    ring1.geometry.dispose()
    ringMat1.dispose()
    ring2.geometry.dispose()
    ringMat2.dispose()
    nodeGeom.dispose()
    nodeMat.dispose()
  }
}
