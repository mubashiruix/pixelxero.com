import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../lib/motion.js'

const COLORS = ['#25c4ff', '#8fb0ff', '#2457ff', '#ffffff']
const PARTICLE_COUNT = 900

/**
 * A slowly drifting 3D particle field drawn with Three.js. It follows the
 * pointer for a light parallax effect. Three.js is loaded on demand so it
 * does not slow down the first paint of the page.
 */
export default function ParticleField() {
  const mountRef = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    const mount = mountRef.current
    let frameId = 0
    let disposed = false
    let cleanup = () => {}

    import('three').then((THREE) => {
      if (disposed) return

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100)
      camera.position.z = 22

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setClearColor(0x000000, 0)
      mount.appendChild(renderer.domElement)

      const positions = new Float32Array(PARTICLE_COUNT * 3)
      const colors = new Float32Array(PARTICLE_COUNT * 3)
      const palette = COLORS.map((hex) => new THREE.Color(hex))
      for (let i = 0; i < PARTICLE_COUNT; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 60
        positions[i * 3 + 1] = (Math.random() - 0.5) * 34
        positions[i * 3 + 2] = (Math.random() - 0.5) * 30
        const color = palette[Math.floor(Math.random() * palette.length)]
        colors[i * 3] = color.r
        colors[i * 3 + 1] = color.g
        colors[i * 3 + 2] = color.b
      }

      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
      const material = new THREE.PointsMaterial({
        size: 0.09,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
      const points = new THREE.Points(geometry, material)
      scene.add(points)

      const pointer = { x: 0, y: 0 }
      const onPointerMove = (event) => {
        const rect = mount.getBoundingClientRect()
        pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
        pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2
      }
      window.addEventListener('pointermove', onPointerMove)

      const resize = () => {
        const { clientWidth, clientHeight } = mount
        renderer.setSize(clientWidth, clientHeight, false)
        camera.aspect = clientWidth / clientHeight
        camera.updateProjectionMatrix()
      }
      resize()
      const observer = new ResizeObserver(resize)
      observer.observe(mount)

      const start = performance.now()
      const animate = () => {
        const elapsed = (performance.now() - start) / 1000
        points.rotation.y = elapsed * 0.04 + pointer.x * 0.12
        points.rotation.x = Math.sin(elapsed * 0.1) * 0.08 + pointer.y * 0.06
        camera.position.x += (pointer.x * 1.5 - camera.position.x) * 0.04
        camera.position.y += (-pointer.y * 1.5 - camera.position.y) * 0.04
        camera.lookAt(0, 0, 0)
        renderer.render(scene, camera)
        frameId = requestAnimationFrame(animate)
      }
      animate()

      cleanup = () => {
        cancelAnimationFrame(frameId)
        window.removeEventListener('pointermove', onPointerMove)
        observer.disconnect()
        geometry.dispose()
        material.dispose()
        renderer.dispose()
        renderer.domElement.remove()
      }
    })

    return () => {
      disposed = true
      cleanup()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 mix-blend-screen opacity-70"
    />
  )
}
