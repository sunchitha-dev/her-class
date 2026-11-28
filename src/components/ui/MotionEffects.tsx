import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const originals = new WeakMap<HTMLElement, string>()

function splitWords(el: HTMLElement) {
  if (el.dataset.split === '1' || el.closest('[data-no-split]')) return [] as HTMLElement[]
  originals.set(el, el.innerHTML)
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  while (walker.nextNode()) {
    const n = walker.currentNode as Text
    if (n.textContent && n.textContent.trim()) nodes.push(n)
  }
  const words: HTMLElement[] = []
  nodes.forEach((node) => {
    const parts = node.textContent!.split(/(\s+)/)
    const frag = document.createDocumentFragment()
    parts.forEach((part) => {
      if (!part) return
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return }
      const span = document.createElement('span')
      span.className = 'split-word'
      span.style.display = 'inline-block'
      span.textContent = part
      frag.appendChild(span)
      words.push(span)
    })
    node.parentNode?.replaceChild(frag, node)
  })
  el.dataset.split = '1'
  return words
}

export function MotionEffects() {
  const { pathname } = useLocation()
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    window.scrollTo(0, 0)
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    lenis.scrollTo(0, { immediate: true })
    const onTick = (time: number) => { lenis.raf(time * 1000) }
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    const splitEls: HTMLElement[] = []
    const created: ScrollTrigger[] = []
    const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]')
    targets.forEach((section) => {
      if (section.querySelector('[data-animated-content]')) return
      const textEls = Array.from(section.querySelectorAll<HTMLElement>('h1,h2,h3,h4,p,li,blockquote,.eyebrow'))
        .filter((el) => !el.closest('[data-no-split]') && !el.closest('[data-animated-content]') && !el.closest('nav') && !el.closest('footer') && el.children.length === 0)
      const words: HTMLElement[] = []
      textEls.forEach((el) => { words.push(...splitWords(el)); if (el.dataset.split === '1') splitEls.push(el) })
      const tw = words.length
        ? gsap.fromTo(words,
          { autoAlpha: 0, y: 18, rotateX: -40 },
          { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.7, ease: 'power3.out', stagger: 0.012, scrollTrigger: { trigger: section, start: 'top 85%', once: true } }
        )
        : gsap.fromTo(section, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: section, start: 'top 88%', once: true } })
      if (tw.scrollTrigger) created.push(tw.scrollTrigger)
    })
    ScrollTrigger.refresh()

    return () => {
      created.forEach((t) => t.kill())
      splitEls.forEach((el) => { const html = originals.get(el); if (html !== undefined) { el.innerHTML = html; delete el.dataset.split } })
      gsap.ticker.remove(onTick)
      lenis.destroy()
    }
  }, [pathname])

  return null
}
