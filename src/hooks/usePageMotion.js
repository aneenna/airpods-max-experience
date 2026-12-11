import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'

gsap.registerPlugin(ScrollTrigger)

export default function usePageMotion() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = prefersReducedMotion ? null : new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9 })
    let frameId

    const handleAnchorNavigation = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target.closest?.('a[href^="#"]')
      const href = link?.getAttribute('href')
      const target = href && document.querySelector(href)
      if (!target) return
      event.preventDefault()
      window.history.pushState(null, '', href)
      if (lenis) lenis.scrollTo(target, { duration: 1.25 })
      else target.scrollIntoView({ behavior: 'auto' })
    }
    document.addEventListener('click', handleAnchorNavigation)

    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (time) => {
        lenis.raf(time)
        frameId = requestAnimationFrame(tick)
      }
      frameId = requestAnimationFrame(tick)
    }

    const context = gsap.context(() => {
      if (prefersReducedMotion) return

      const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } })
      entrance.from('.hero-backdrop', { opacity: 0, y: 34, duration: 1.2 })
        .from('.hero-title span', { yPercent: 110, opacity: 0, stagger: 0.15, duration: 0.9 }, '-=0.72')
        .from('.hero-eyebrow, .hero-description, .hero-cta', { y: 24, opacity: 0, stagger: 0.14, duration: 0.72 }, '-=0.54')
        .from('.hero-product', { scale: 0.82, rotate: 5, opacity: 0, duration: 1.2 }, '-=1.1')
        .from('.site-header', { y: -24, opacity: 0, duration: 0.7 }, '-=1.15')
        .from('.scroll-cue, .hero-index, .art-caption', { opacity: 0, duration: 0.55, stagger: 0.08 }, '-=0.6')

      const overviewTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.overview',
          start: 'top top',
          end: '+=2300',
          scrub: 1,
          pin: '.overview-stage',
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
      overviewTimeline.fromTo('.overview-product', { x: '23vw', y: '4vh', rotateY: -28, rotateZ: 5, scale: 0.73 }, { x: 0, y: 0, rotateY: 0, rotateZ: -4, scale: 1.07, duration: 1 })
        .fromTo('.overview-ghost', { x: '12vw', opacity: 0.15, scale: 0.82 }, { x: '-11vw', opacity: 0.55, scale: 1.08, duration: 1 }, '<')
        .fromTo('.overview-headline', { y: '23vh', opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.24)
        .fromTo('.note-left', { x: '-4vw', opacity: 0 }, { x: 0, opacity: 1, duration: 0.35 }, 0.54)
        .fromTo('.note-right', { x: '4vw', opacity: 0 }, { x: 0, opacity: 1, duration: 0.35 }, 0.67)
        .to('.overview-product', { x: '-12vw', y: '-3vh', rotateY: 14, rotateZ: 4, scale: 0.78, duration: 0.65 }, 1.3)
        .to('.overview-halo', { scale: 1.7, opacity: 0.2, duration: 0.75 }, 1.05)
        .to('.overview-progress span', { scaleX: 1, duration: 2 })

      gsap.to('.hero-backdrop', {
        yPercent: 22,
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })

      gsap.utils.toArray('.feature').forEach((feature) => {
        gsap.fromTo(feature.querySelector('.feature-copy'), { y: 65, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: { trigger: feature, start: 'top 76%', end: 'top 28%', scrub: 0.65 },
        })
        gsap.fromTo(feature.querySelector('.feature-visual'), { clipPath: 'inset(12% 12% 12% 12% round 50%)', scale: 0.87, rotate: 2 }, {
          clipPath: 'inset(0% 0% 0% 0% round 2px)',
          scale: 1,
          rotate: 0,
          duration: 1,
          scrollTrigger: { trigger: feature, start: 'top 82%', end: 'top 24%', scrub: 0.8 },
        })
      })

      gsap.utils.toArray('.feature').forEach((feature, index) => {
        ScrollTrigger.create({
          trigger: feature,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => document.querySelectorAll('.feature-tabs button').forEach((button, buttonIndex) => button.classList.toggle('is-active', index === buttonIndex)),
          onEnterBack: () => document.querySelectorAll('.feature-tabs button').forEach((button, buttonIndex) => button.classList.toggle('is-active', index === buttonIndex)),
        })
      })

      gsap.fromTo('.color-product', { clipPath: 'inset(25% 0 25% 0)', scale: 0.9 }, {
        clipPath: 'inset(0% 0 0% 0)',
        scale: 1,
        scrollTrigger: { trigger: '.color-stage', start: 'top 78%', end: 'center center', scrub: 0.7 },
      })

      gsap.fromTo('.pricing-product', { y: 70, opacity: 0 }, {
        y: 0,
        opacity: 1,
        scrollTrigger: { trigger: '.pricing', start: 'top 72%', end: 'center center', scrub: 0.7 },
      })

      gsap.fromTo('.contact-art img', { y: 50, rotate: -6, scale: 0.9 }, {
        y: -20,
        rotate: 3,
        scale: 1.04,
        scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'center center', scrub: 0.9 },
      })
    })

    return () => {
      context.revert()
      if (frameId) cancelAnimationFrame(frameId)
      document.removeEventListener('click', handleAnchorNavigation)
      lenis?.destroy()
    }
  }, [])
}