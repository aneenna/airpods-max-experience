import { useEffect, useRef } from 'react'

export default function AudioOrbit() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    let active = true
    let requestId
    let resizeObserver
    let renderer
    let scene
    let camera
    let group
    let materials = []
    let nodeGeometry
    let nodeMaterial

    const initialize = async () => {
      const THREE = await import('three')
      if (!active) return

      scene = new THREE.Scene()
      camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
      camera.position.z = 8
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6))
      group = new THREE.Group()
      scene.add(group)

      materials = [0, 1, 2].map((index) => new THREE.MeshBasicMaterial({
        color: index === 1 ? 0xb9c0c6 : 0x767d84,
        transparent: true,
        opacity: index === 1 ? 0.78 : 0.34,
        wireframe: true,
      }))

      materials.forEach((material, index) => {
        const geometry = new THREE.TorusGeometry(1.05 + index * 0.25, 0.012, 8, 120)
        const ring = new THREE.Mesh(geometry, material)
        ring.rotation.set(index * 0.62, index * 0.54, index * 0.32)
        group.add(ring)
      })

      nodeGeometry = new THREE.SphereGeometry(0.055, 12, 12)
      nodeMaterial = new THREE.MeshBasicMaterial({ color: 0xe7e9eb })
      for (let index = 0; index < 18; index += 1) {
        const angle = (index / 18) * Math.PI * 2
        const node = new THREE.Mesh(nodeGeometry, nodeMaterial)
        node.position.set(Math.cos(angle) * 1.85, Math.sin(angle) * 1.18, Math.sin(angle * 2) * 0.42)
        group.add(node)
      }

      const resize = () => {
        const bounds = canvas.getBoundingClientRect()
        if (!bounds.width || !bounds.height) return
        renderer.setSize(bounds.width, bounds.height, false)
        camera.aspect = bounds.width / bounds.height
        camera.updateProjectionMatrix()
      }
      resize()
      resizeObserver = new ResizeObserver(resize)
      resizeObserver.observe(canvas)

      let frame = 0
      const render = () => {
        group.rotation.y += 0.0016
        group.rotation.x = Math.sin(frame * 0.003) * 0.08
        renderer.render(scene, camera)
        frame += 1
        requestId = requestAnimationFrame(render)
      }
      requestId = requestAnimationFrame(render)
    }

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        intersectionObserver.disconnect()
        initialize()
      }
    }, { rootMargin: '20% 0px' })
    intersectionObserver.observe(canvas)

    return () => {
      active = false
      intersectionObserver.disconnect()
      if (requestId) cancelAnimationFrame(requestId)
      resizeObserver?.disconnect()
      group?.children.forEach((child) => child.geometry?.dispose())
      materials.forEach((material) => material.dispose())
      nodeGeometry?.dispose()
      nodeMaterial?.dispose()
      renderer?.dispose()
    }
  }, [])

  return <canvas className="audio-orbit-canvas" ref={canvasRef} role="img" aria-label="Three-dimensional sound waves orbiting in space" />
}