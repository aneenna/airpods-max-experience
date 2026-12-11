import { Component, Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Bounds, Center, ContactShadows, Html, useGLTF } from '@react-three/drei'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const modelPath = '/models/airpods_max.glb'
const fullTurn = Math.PI * 2

useGLTF.preload(modelPath)

function ModelLoading() {
  return (
    <Html center>
      <div className="rotation-loading" role="status" aria-live="polite">
        <span className="rotation-loader-ring" />
        <span>Loading model</span>
      </div>
    </Html>
  )
}

class ModelErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return (
        <Html center>
          <div className="rotation-model-error" role="status">3D preview unavailable</div>
        </Html>
      )
    }

    return this.props.children
  }
}

function AirpodsModel({ rotationState, onDragChange }) {
  const { scene } = useGLTF(modelPath)
  const pivot = useRef(null)
  const pointer = useRef(null)

  useFrame((_, delta) => {
    if (!pivot.current) return
    const state = rotationState.current
    const damping = 1 - Math.exp(-14 * delta)
    const targetYaw = state.scrollYaw + state.dragYaw
    const targetPitch = state.scrollPitch + state.dragPitch

    pivot.current.rotation.y += (targetYaw - pivot.current.rotation.y) * damping
    pivot.current.rotation.x += (targetPitch - pivot.current.rotation.x) * damping
  })

  const handlePointerDown = (event) => {
    event.stopPropagation()
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    event.target.setPointerCapture(event.pointerId)
    onDragChange(true)
  }

  const handlePointerMove = (event) => {
    if (!pointer.current) return
    event.stopPropagation()
    const deltaX = event.clientX - pointer.current.x
    const deltaY = event.clientY - pointer.current.y
    pointer.current.x = event.clientX
    pointer.current.y = event.clientY
    rotationState.current.dragYaw += deltaX * 0.012
    rotationState.current.dragPitch = Math.max(-1.05, Math.min(1.05, rotationState.current.dragPitch - deltaY * 0.009))
  }

  const handlePointerUp = (event) => {
    if (!pointer.current) return
    event.stopPropagation()
    if (event.target.hasPointerCapture?.(pointer.current.id)) {
      event.target.releasePointerCapture(pointer.current.id)
    }
    pointer.current = null
    onDragChange(false)
  }

  return (
    <group
      ref={pivot}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <primitive object={scene} dispose={null} />
    </group>
  )
}

function ProductScene({ rotationState, onDragChange, isMobile }) {
  return (
    <>
      <color attach="background" args={['#080808']} />
      <ambientLight intensity={1} />
      <directionalLight position={[2.8, 3.8, 4]} intensity={4} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-3.4, 1.2, 2.6]} intensity={2.2} color="#c6d1df" />
      <directionalLight position={[0.5, 3.2, -3.2]} intensity={4.5} color="#f0f3f6" />
      <Bounds fit clip observe margin={isMobile ? 1.08 : 1.12}>
        <Center>
          <Suspense fallback={<ModelLoading />}>
            <ModelErrorBoundary>
              <AirpodsModel rotationState={rotationState} onDragChange={onDragChange} />
            </ModelErrorBoundary>
          </Suspense>
        </Center>
      </Bounds>
      <ContactShadows position={[0, -0.055, 0]} opacity={0.16} scale={0.18} blur={2.6} far={0.12} resolution={256} />
    </>
  )
}

export default function Product360Viewer() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const rotationState = useRef({ progress: 0, scrollYaw: 0, scrollPitch: 0, dragYaw: 0, dragPitch: 0 })
  const [isActive, setIsActive] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    if (!section || !stage) return undefined

        const observer = new IntersectionObserver(([entry]) => {
          setIsMobile(entry.target.clientWidth <= 600)
          setIsActive(entry.isIntersecting)
        }, { rootMargin: '180px 0px' })
    observer.observe(section)

    const context = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const state = rotationState.current
      gsap.to(state, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=1800',
          scrub: 0.7,
          pin: stage,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (trigger) => {
            state.progress = trigger.progress
            state.scrollYaw = trigger.progress * fullTurn
            state.scrollPitch = Math.sin(trigger.progress * fullTurn) * 0.52
          },
          onRefresh: (trigger) => {
            state.progress = trigger.progress
            state.scrollYaw = trigger.progress * fullTurn
            state.scrollPitch = Math.sin(trigger.progress * fullTurn) * 0.52
          },
        },
      })
    }, section)

    return () => {
      observer.disconnect()
      context.revert()
    }
  }, [])

  return (
    <section className="rotation-section" id="rotation-view" ref={sectionRef} aria-labelledby="rotation-heading">
      <div className="rotation-stage" ref={stageRef}>
        <div className="rotation-heading">
          <p className="eyebrow">A closer look / 360°</p>
          <h2 id="rotation-heading">Turn it over<span>.</span></h2>
        </div>
        <div className={`rotation-canvas-wrap${isDragging ? ' is-dragging' : ''}`}>
          {isActive && (
            <Canvas
              className="rotation-canvas"
              camera={{ position: [0, 0, 1], fov: 36, near: 0.001, far: 100 }}
              dpr={[1, 1.5]}
              frameloop="always"
              gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
              shadows
              fallback={<div className="rotation-model-error" role="status">3D preview unavailable</div>}
              aria-label="Interactive 3D view of the AirPods Max model"
            >
              <ProductScene rotationState={rotationState} onDragChange={setIsDragging} />
                          <ProductScene rotationState={rotationState} onDragChange={setIsDragging} isMobile={isMobile} />
            </Canvas>
          )}
        </div>
        <p className="rotation-credit">
          “Airpods MAX” by <a href="https://sketchfab.com/empty.plainaxes" target="_blank" rel="noreferrer">Empty</a>
          {' · '}<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
        </p>
      </div>
    </section>
  )
}