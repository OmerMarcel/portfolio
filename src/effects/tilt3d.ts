/**
 * Interactive CSS 3D perspective tilt + dynamic spotlight glare on [data-tilt] cards,
 * and AOS-style scroll-reveal observer on [data-aos] elements.
 */

export function mountTilt3D(root: ParentNode = document): () => void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches
  if (reducedMotion || coarsePointer) return () => {}

  const cleanups: Array<() => void> = []
  const elements = Array.from(root.querySelectorAll<HTMLElement>('[data-tilt]'))

  for (const el of elements) {
    if (el.dataset.tiltBound === '1') continue
    el.dataset.tiltBound = '1'

    const maxTilt = Number(el.dataset.tiltMax ?? '7')
    const scale = Number(el.dataset.tiltScale ?? '1.015')

    const onMove = (ev: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const px = (ev.clientX - rect.left) / rect.width
      const py = (ev.clientY - rect.top) / rect.height
      const rx = (0.5 - py) * (maxTilt * 2)
      const ry = (px - 0.5) * (maxTilt * 2)

      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
      el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`
      el.classList.add('is-tilting')
    }

    const onLeave = () => {
      el.style.transform = ''
      el.classList.remove('is-tilting')
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    cleanups.push(() => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      delete el.dataset.tiltBound
    })
  }

  return () => {
    cleanups.forEach((fn) => fn())
  }
}

export function mountScrollReveal(root: ParentNode = document): () => void {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-aos]'))

  if (reducedMotion) {
    targets.forEach((el) => el.classList.add('aos-animate'))
    return () => {}
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const el = entry.target as HTMLElement
        const delay = Number(el.dataset.aosDelay ?? '0')
        if (delay > 0) {
          el.style.transitionDelay = `${delay}ms`
        }
        el.classList.add('aos-animate')
        io.unobserve(el)
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
  )

  targets.forEach((el) => {
    el.classList.add('aos-init')
    io.observe(el)
  })

  return () => io.disconnect()
}
