import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { ThemeMode } from '../../hooks/useTheme'

interface AmbientSceneProps {
  theme: ThemeMode
}

export default function AmbientScene({ theme }: AmbientSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = hostRef.current
    if (!container) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      })
    } catch {
      return
    }

    const isLight = theme === 'light'
    const isMobile = window.innerWidth < 768
    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100)
    camera.position.set(0, 2.7, 9.4)
    camera.lookAt(0, -0.4, 0)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.5))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const cols = isMobile ? 24 : 40
    const rows = isMobile ? 16 : 24
    const count = cols * rows
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const baseXZ = new Float32Array(count * 2)

    const baseColor = new THREE.Color(isLight ? '#cbd5e1' : '#2d3748')
    const cyan = new THREE.Color(isLight ? '#0284C7' : '#35D9FF')
    const violet = new THREE.Color(isLight ? '#7C3AED' : '#A879FF')
    const tmp = new THREE.Color()

    const spacingX = isMobile ? 0.72 : 0.56
    const spacingZ = isMobile ? 0.68 : 0.54
    const offsetX = ((cols - 1) * spacingX) / 2
    const offsetZ = ((rows - 1) * spacingZ) / 2

    let i = 0
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * spacingX - offsetX
        const z = r * spacingZ - offsetZ
        positions[i * 3] = x
        positions[i * 3 + 1] = 0
        positions[i * 3 + 2] = z
        baseXZ[i * 2] = x
        baseXZ[i * 2 + 1] = z
        tmp.copy(cyan).lerp(violet, c / cols)
        colors[i * 3] = tmp.r * 0.5
        colors[i * 3 + 1] = tmp.g * 0.5
        colors[i * 3 + 2] = tmp.b * 0.5
        i++
      }
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({
      size: isMobile ? 0.068 : 0.06,
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.55 : 0.72,
      sizeAttenuation: true,
      depthWrite: false,
    })

    const points = new THREE.Points(geometry, material)
    points.position.y = -1.7
    scene.add(points)

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const onMove = (e: MouseEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1
    }
    const onResize = () => {
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('resize', onResize)

    let rafId = 0
    let t = 0
    const clock = new THREE.Clock()

    const render = () => {
      rafId = window.requestAnimationFrame(render)
      const delta = Math.min(clock.getDelta(), 0.05)
      t += delta * 0.65

      pointer.x += (pointer.tx - pointer.x) * 0.05
      pointer.y += (pointer.ty - pointer.y) * 0.05
      camera.position.x = pointer.x * 0.8
      camera.position.y = 2.7 + pointer.y * 0.4
      camera.lookAt(0, -0.5, 0)

      const posAttr = geometry.attributes.position as THREE.BufferAttribute
      const colAttr = geometry.attributes.color as THREE.BufferAttribute
      const pArr = posAttr.array as Float32Array
      const cArr = colAttr.array as Float32Array

      for (let idx = 0; idx < count; idx++) {
        const bx = baseXZ[idx * 2]
        const bz = baseXZ[idx * 2 + 1]
        const dist = Math.hypot(bx - pointer.x * 6, bz + pointer.y * 4)
        const ripple = Math.exp(-dist * 0.24) * 0.9
        const wave = Math.sin(bx * 0.42 + t) * 0.34 + Math.cos(bz * 0.44 + t * 0.85) * 0.26 + ripple
        pArr[idx * 3 + 1] = wave

        const blend = Math.min(1, Math.max(0, (bx + offsetX) / (offsetX * 2)))
        const intensity = Math.min(1, Math.max(0.18, (wave + 0.3) * 0.52 + ripple * 0.8))
        tmp.copy(baseColor).lerp(cyan.clone().lerp(violet, blend), intensity)
        cArr[idx * 3] = tmp.r
        cArr[idx * 3 + 1] = tmp.g
        cArr[idx * 3 + 2] = tmp.b
      }

      posAttr.needsUpdate = true
      colAttr.needsUpdate = true
      renderer.render(scene, camera)
    }

    render()

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [theme])

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-75"
    />
  )
}
