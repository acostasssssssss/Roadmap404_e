import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface HeroScene3DProps {
  className?: string
}

const COLORS = {
  violet: 0x705cf6,
  mint: 0x19b887,
  sky: 0x4b9cf5,
  lightViolet: 0xa78bfa,
}

export function HeroScene3D({ className = '' }: HeroScene3DProps) {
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
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    const initialWidth = container.clientWidth || 320
    const initialHeight = container.clientHeight || 320

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(initialWidth, initialHeight)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      42,
      initialWidth / initialHeight,
      0.1,
      100,
    )
    camera.position.set(0, 0, 6.2)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75)
    scene.add(ambientLight)

    const keyLight = new THREE.PointLight(COLORS.violet, 18, 20)
    keyLight.position.set(3.5, 3, 4)
    scene.add(keyLight)

    const fillLight = new THREE.PointLight(COLORS.mint, 14, 20)
    fillLight.position.set(-3.5, -2.5, 3.5)
    scene.add(fillLight)

    const rimLight = new THREE.PointLight(COLORS.sky, 12, 20)
    rimLight.position.set(0, 4, -3)
    scene.add(rimLight)

    // Root group for smooth mouse-driven tilt
    const rootGroup = new THREE.Group()
    scene.add(rootGroup)

    // Central floating crystal (double-layer icosahedron: glowing core + wireframe shell)
    const coreGeometry = new THREE.IcosahedronGeometry(1.18, 0)
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: COLORS.violet,
      emissive: COLORS.violet,
      emissiveIntensity: 0.28,
      roughness: 0.22,
      metalness: 0.25,
      clearcoat: 0.85,
      clearcoatRoughness: 0.15,
      flatShading: true,
    })
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial)

    const wireGeometry = new THREE.IcosahedronGeometry(1.42, 1)
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: COLORS.sky,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    })
    const wireMesh = new THREE.Mesh(wireGeometry, wireMaterial)

    const crystalGroup = new THREE.Group()
    crystalGroup.add(coreMesh, wireMesh)
    rootGroup.add(crystalGroup)

    // Two tilted orbital rings spinning in opposite directions
    const ring1Geometry = new THREE.TorusGeometry(2.05, 0.032, 16, 96)
    const ring1Material = new THREE.MeshStandardMaterial({
      color: COLORS.mint,
      emissive: COLORS.mint,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.5,
      transparent: true,
      opacity: 0.85,
    })
    const ring1 = new THREE.Mesh(ring1Geometry, ring1Material)
    ring1.rotation.set(Math.PI * 0.34, Math.PI * 0.14, 0)
    rootGroup.add(ring1)

    const ring2Geometry = new THREE.TorusGeometry(2.42, 0.024, 16, 96)
    const ring2Material = new THREE.MeshStandardMaterial({
      color: COLORS.sky,
      emissive: COLORS.lightViolet,
      emissiveIntensity: 0.4,
      roughness: 0.3,
      metalness: 0.45,
      transparent: true,
      opacity: 0.72,
    })
    const ring2 = new THREE.Mesh(ring2Geometry, ring2Material)
    ring2.rotation.set(-Math.PI * 0.28, -Math.PI * 0.22, Math.PI * 0.1)
    rootGroup.add(ring2)

    // Subtle floating star/particle field
    const particleCount = 110
    const positions = new Float32Array(particleCount * 3)
    const particleColors = new Float32Array(particleCount * 3)
    const palette = [
      new THREE.Color(COLORS.violet),
      new THREE.Color(COLORS.mint),
      new THREE.Color(COLORS.sky),
      new THREE.Color(0xffffff),
    ]

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.6 + Math.random() * 2.4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)

      const chosenColor = palette[i % palette.length]
      particleColors[i * 3] = chosenColor.r
      particleColors[i * 3 + 1] = chosenColor.g
      particleColors[i * 3 + 2] = chosenColor.b
    }

    const particlesGeometry = new THREE.BufferGeometry()
    particlesGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3),
    )
    particlesGeometry.setAttribute(
      'color',
      new THREE.BufferAttribute(particleColors, 3),
    )

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    })
    const particles = new THREE.Points(particlesGeometry, particlesMaterial)
    rootGroup.add(particles)

    // Pointer interactivity (normalized -1..1)
    const targetPointer = { x: 0, y: 0 }
    const currentPointer = { x: 0, y: 0 }

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return

      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1)

      targetPointer.x = Math.max(-1, Math.min(1, nx))
      targetPointer.y = Math.max(-1, Math.min(1, ny))
    }

    const handlePointerLeave = () => {
      targetPointer.x = 0
      targetPointer.y = 0
    }

    if (!reducedMotion) {
      container.addEventListener('pointermove', handlePointerMove)
      container.addEventListener('pointerleave', handlePointerLeave)
    }

    // Responsive ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const { width, height } = entry.contentRect
      if (width <= 0 || height <= 0) return

      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(width, height)

      if (reducedMotion) {
        renderer.render(scene, camera)
      }
    })
    resizeObserver.observe(container)

    // Animation loop
    let animationFrameId: number | null = null
    const clock = new THREE.Clock()

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime()

      // Smooth lerp toward pointer position
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05

      rootGroup.rotation.y = currentPointer.x * 0.45
      rootGroup.rotation.x = -currentPointer.y * 0.32

      // Calm idle floating & counter-rotating elements
      crystalGroup.position.y = Math.sin(elapsed * 1.1) * 0.14
      coreMesh.rotation.y = elapsed * 0.28
      coreMesh.rotation.x = elapsed * 0.16
      wireMesh.rotation.y = -elapsed * 0.18
      wireMesh.rotation.z = elapsed * 0.12

      ring1.rotation.z = elapsed * 0.35
      ring2.rotation.z = -elapsed * 0.26
      particles.rotation.y = elapsed * 0.05
      particles.rotation.x = elapsed * 0.02

      renderer.render(scene, camera)
      animationFrameId = window.requestAnimationFrame(renderFrame)
    }

    if (reducedMotion) {
      // Static initial pose for reduced motion
      crystalGroup.rotation.set(0.25, 0.4, 0.1)
      renderer.render(scene, camera)
    } else {
      animationFrameId = window.requestAnimationFrame(renderFrame)
    }

    // Complete cleanup on unmount
    return () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId)
      }
      resizeObserver.disconnect()
      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerleave', handlePointerLeave)

      coreGeometry.dispose()
      coreMaterial.dispose()
      wireGeometry.dispose()
      wireMaterial.dispose()
      ring1Geometry.dispose()
      ring1Material.dispose()
      ring2Geometry.dispose()
      ring2Material.dispose()
      particlesGeometry.dispose()
      particlesMaterial.dispose()

      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full select-none ${className}`}
      aria-hidden="true"
    />
  )
}
