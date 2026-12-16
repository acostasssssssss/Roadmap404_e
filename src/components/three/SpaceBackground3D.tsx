import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const SPACE_BG = 0x0b1020
const COLORS = {
  violet: 0x705cf6,
  mint: 0x19b887,
  sky: 0x4b9cf5,
  starWhite: 0xe2e8f0,
}

export function SpaceBackground3D() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion =
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    const width = window.innerWidth || 1280
    const height = window.innerHeight || 720

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(SPACE_BG, 1)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(SPACE_BG, 0.028)

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100)
    camera.position.set(0, 0, 18)

    const worldGroup = new THREE.Group()
    scene.add(worldGroup)

    // Starfield particles
    const starCount = 480
    const starPositions = new Float32Array(starCount * 3)
    const starColors = new Float32Array(starCount * 3)
    const palette = [
      new THREE.Color(COLORS.violet),
      new THREE.Color(COLORS.mint),
      new THREE.Color(COLORS.sky),
      new THREE.Color(COLORS.starWhite),
    ]

    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 46
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 32
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 6

      const color = palette[i % palette.length]
      starColors[i * 3] = color.r
      starColors[i * 3 + 1] = color.g
      starColors[i * 3 + 2] = color.b
    }

    const starsGeometry = new THREE.BufferGeometry()
    starsGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(starPositions, 3),
    )
    starsGeometry.setAttribute(
      'color',
      new THREE.BufferAttribute(starColors, 3),
    )

    const starsMaterial = new THREE.PointsMaterial({
      size: 0.13,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    })

    const stars = new THREE.Points(starsGeometry, starsMaterial)
    worldGroup.add(stars)

    // 4 subtle wireframe geometric shapes floating in depth
    const shapeConfigs: Array<{
      geometry: THREE.BufferGeometry
      color: number
      position: [number, number, number]
      speed: [number, number]
    }> = [
      {
        geometry: new THREE.IcosahedronGeometry(2.3, 0),
        color: COLORS.violet,
        position: [-11, 5.5, -8],
        speed: [0.09, 0.14],
      },
      {
        geometry: new THREE.OctahedronGeometry(1.9, 0),
        color: COLORS.mint,
        position: [12, -4.5, -9],
        speed: [-0.11, 0.08],
      },
      {
        geometry: new THREE.TorusGeometry(2.1, 0.25, 10, 28),
        color: COLORS.sky,
        position: [9.5, 6.2, -12],
        speed: [0.07, -0.12],
      },
      {
        geometry: new THREE.DodecahedronGeometry(1.7, 0),
        color: COLORS.violet,
        position: [-10, -6.2, -10],
        speed: [-0.08, -0.1],
      },
    ]

    const wireMeshes: Array<{
      mesh: THREE.Mesh
      geometry: THREE.BufferGeometry
      material: THREE.MeshBasicMaterial
      baseY: number
      speed: [number, number]
      phaseOffset: number
    }> = shapeConfigs.map((cfg, idx) => {
      const material = new THREE.MeshBasicMaterial({
        color: cfg.color,
        wireframe: true,
        transparent: true,
        opacity: 0.13,
      })
      const mesh = new THREE.Mesh(cfg.geometry, material)
      mesh.position.set(...cfg.position)
      worldGroup.add(mesh)

      return {
        mesh,
        geometry: cfg.geometry,
        material,
        baseY: cfg.position[1],
        speed: cfg.speed,
        phaseOffset: idx * 1.4,
      }
    })

    // Mouse parallax
    const targetPointer = { x: 0, y: 0 }
    const currentPointer = { x: 0, y: 0 }

    const handlePointerMove = (event: PointerEvent) => {
      const w = window.innerWidth || 1
      const h = window.innerHeight || 1
      targetPointer.x = (event.clientX / w) * 2 - 1
      targetPointer.y = -((event.clientY / h) * 2 - 1)
    }

    const handleResize = () => {
      const nextW = window.innerWidth || 1280
      const nextH = window.innerHeight || 720
      camera.aspect = nextW / nextH
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(nextW, nextH)

      if (reducedMotion) {
        renderer.render(scene, camera)
      }
    }

    if (!reducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
    }
    window.addEventListener('resize', handleResize)

    let animationFrameId: number | null = null
    const clock = new THREE.Clock()

    const animate = () => {
      const elapsed = clock.getElapsedTime()

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.04
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.04

      worldGroup.rotation.y = currentPointer.x * 0.14
      worldGroup.rotation.x = -currentPointer.y * 0.1

      stars.rotation.y = elapsed * 0.012
      stars.rotation.x = elapsed * 0.005

      for (const item of wireMeshes) {
        item.mesh.rotation.x = elapsed * item.speed[0]
        item.mesh.rotation.y = elapsed * item.speed[1]
        item.mesh.position.y =
          item.baseY + Math.sin(elapsed * 0.6 + item.phaseOffset) * 0.65
      }

      renderer.render(scene, camera)
      animationFrameId = window.requestAnimationFrame(animate)
    }

    if (reducedMotion) {
      renderer.render(scene, camera)
    } else {
      animationFrameId = window.requestAnimationFrame(animate)
    }

    return () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId)
      }
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('resize', handleResize)

      starsGeometry.dispose()
      starsMaterial.dispose()
      for (const item of wireMeshes) {
        item.geometry.dispose()
        item.material.dispose()
      }

      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 -z-10 bg-[#0B1020]"
      aria-hidden="true"
    />
  )
}
