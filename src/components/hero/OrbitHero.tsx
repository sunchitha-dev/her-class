import { useEffect, useMemo, useRef, useState, type PointerEvent as RP } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { courses as allCourses } from '../../data/mock'
import { formatPrice } from '../../lib/data'
import { useStore } from '../../lib/store'
import { cn } from '../../lib/utils'
// @ts-ignore - JS React Bits component
import CircularGallery from './CircularGallery'


type S = { id: string; x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number; o: number; open: number; vx: number; vy: number; vz: number; vrx: number; vry: number; vrz: number; vs: number; vo: number; vopen: number; slot: number; hover: boolean; drag: boolean; seed: number }
const N = 12
const TAU = Math.PI * 2
const K = { x: 120, y: 120, z: 140, rx: 160, ry: 160, rz: 120, s: 170, o: 90, open: 110 }
const D = { x: 17, y: 17, z: 20, rx: 18, ry: 18, rz: 15, s: 21, o: 19, open: 20 }
const spring = (p: number, v: number, t: number, k: number, d: number, dt: number) => { v += ((t - p) * k - v * d) * dt; p += v * dt; return [p, v] as const }
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

function ringPoint(t: number, a: number, b: number) {
  const c = Math.cos(t), s = Math.sin(t)
  // superellipse exponent .5 per axis (rounded rectangle feel)
  return { x: Math.sign(c) * Math.pow(Math.abs(c), 0.5) * a, y: Math.sign(s) * Math.pow(Math.abs(s), 0.5) * b }
}
function buildRing(a: number, b: number) {
  const pts: { x: number; y: number; l: number }[] = []
  let l = 0, prev = ringPoint(0, a, b)
  for (let i = 0; i <= 720; i++) {
    const t = (i / 720) * TAU
    const p = ringPoint(t, a, b)
    if (i > 0) l += Math.hypot(p.x - prev.x, p.y - prev.y)
    pts.push({ x: p.x, y: p.y, l })
    prev = p
  }
  const total = pts[pts.length - 1].l || 1
  return { pts, total }
}
function sampleRing(ring: ReturnType<typeof buildRing>, dist: number) {
  const d = ((dist % ring.total) + ring.total) % ring.total
  let lo = 0, hi = ring.pts.length - 1
  while (lo < hi) { const m = (lo + hi) >> 1; if (ring.pts[m].l < d) lo = m + 1; else hi = m }
  const p1 = ring.pts[Math.max(0, lo - 1)], p2 = ring.pts[lo]
  const span = p2.l - p1.l || 1
  const t = (d - p1.l) / span
  return { x: lerp(p1.x, p2.x, t), y: lerp(p1.y, p2.y, t) }
}

const items = allCourses.slice(0, N)
const cats = ['All', ...Array.from(new Set(items.map((c) => c.category.split(' ')[0])))]

export function OrbitHero() {
  const nav = useNavigate()
  const { toast, toggleShelf, isSaved } = useStore()
  const wrapRef = useRef<HTMLDivElement>(null)
  const elsRef = useRef<(HTMLDivElement | null)[]>([])
  const cards = useRef<S[]>([])
  const raf = useRef(0)
  const last = useRef(0)
  const phase = useRef(0)
  const phaseV = useRef(0.035)
  const ptr = useRef({ x: 0, y: 0, vx: 0, vy: 0, down: false, lastX: 0, lastY: 0 })
  const drag = useRef<{ i: number; ox: number; oy: number; sx: number; sy: number; moved: boolean } | null>(null)
  const [query, setQuery] = useState('')
  const [activeCat, setActiveCat] = useState('All')
  const [focus, setFocus] = useState<string | null>(null)
  const [tip, setTip] = useState<{ x: number; y: number; i: number } | null>(null)
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768)
  const [introDone, setIntroDone] = useState(false)
  const introRef = useRef<HTMLDivElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const [cardImgs, setCardImgs] = useState<string[]>([])
  const filtered = useMemo(() => items.filter((c) => {
    const q = query.toLowerCase().trim()
    return (!q || [c.title, c.instructor, c.category].some((v) => v.toLowerCase().includes(q))) && (activeCat === 'All' || c.category.startsWith(activeCat))
  }), [query, activeCat])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const onChange = () => setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    let cancelled = false
    const W = 400, H = 530
    const drawCard = (c: typeof items[0], img: HTMLImageElement | null) => {
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H
      const ctx = cv.getContext('2d')!; const r = 28
      ctx.beginPath(); ctx.moveTo(r,0); ctx.arcTo(W,0,W,H,r); ctx.arcTo(W,H,0,H,r); ctx.arcTo(0,H,0,0,r); ctx.arcTo(0,0,W,0,r); ctx.closePath(); ctx.clip()
      ctx.fillStyle = c.coverColor; ctx.fillRect(0,0,W,H)
      if (img) { ctx.globalAlpha = 0.55; ctx.globalCompositeOperation = 'luminosity'; const s = Math.max(W/img.width, H/img.height); const dw = img.width*s, dh = img.height*s; ctx.drawImage(img, (W-dw)/2, (H-dh)/2, dw, dh); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1 }
      const g = ctx.createLinearGradient(0,H*0.28,0,H); g.addColorStop(0,'transparent'); g.addColorStop(0.44,c.coverColor+'cc'); g.addColorStop(1,c.coverColor); ctx.fillStyle = g; ctx.fillRect(0,0,W,H)
      ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.font = '600 20px system-ui,sans-serif'; ctx.fillText(c.category.split(' ')[0].toUpperCase(), 28, 44)
      ctx.fillStyle = 'rgba(255,255,255,0.2)'; const pw = ctx.measureText(formatPrice(c.price)).width + 28; ctx.beginPath(); ctx.roundRect(W-pw-24,20,pw,36,18); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '600 20px system-ui,sans-serif'; ctx.fillText(formatPrice(c.price), W-pw-10, 44)
      ctx.fillStyle = '#fff'; ctx.font = '700 42px Georgia,serif'; const words = c.title.split(' '); let line='', y=H-150; for (const w of words) { const t=line?line+' '+w:w; if (ctx.measureText(t).width > W-56 && line) { ctx.fillText(line,28,y); line=w; y+=48 } else line=t } ctx.fillText(line,28,y)
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font = '500 22px system-ui,sans-serif'; ctx.fillText(c.instructor, 28, H-62)
      ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.font = '500 20px system-ui,sans-serif'; ctx.fillText(`★ ${c.rating}   ${c.duration}`, 28, H-30)
      return cv.toDataURL('image/jpeg', 0.92)
    }
    Promise.all(items.map(c => new Promise<string>((res) => {
      const img = new Image(); img.crossOrigin = 'anonymous'
      img.onload = () => res(drawCard(c, img)); img.onerror = () => res(drawCard(c, null))
      img.src = c.thumbnail
    }))).then((imgs) => { if (!cancelled) setCardImgs(imgs) })
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    if (!isMobile || introDone) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const overlay = introRef.current
    const headline = headlineRef.current
    if (!overlay || !headline) return
    const cardEls = Array.from(overlay.querySelectorAll<HTMLElement>('[data-intro-card]'))
    const gallery = overlay.querySelector<HTMLElement>('[data-intro-gallery]')
    if (reduce) {
      cardEls.forEach((el) => { el.style.opacity = '0' })
      if (gallery) gallery.style.opacity = '1'
      gsap.set(headline.children, { autoAlpha: 1, y: 0 })
      setIntroDone(true)
      return
    }
    gsap.set(headline.children, { autoAlpha: 0, y: 24 })
    if (gallery) gsap.set(gallery, { autoAlpha: 0, scale: 0.96 })
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    const dirs = [
      { x: -140, y: -180, r: -28 }, { x: 160, y: -140, r: 24 }, { x: -180, y: 60, r: -18 },
      { x: 180, y: 80, r: 20 }, { x: -120, y: 180, r: -22 }, { x: 140, y: 170, r: 26 },
      { x: -60, y: -200, r: -12 }, { x: 60, y: 210, r: 14 }, { x: -200, y: -20, r: -30 },
      { x: 200, y: -10, r: 30 }, { x: -40, y: 160, r: -16 }, { x: 40, y: -160, r: 16 },
    ]
    cardEls.forEach((el, i) => {
      const d = dirs[i % dirs.length]
      gsap.set(el, { x: d.x, y: d.y, rotation: d.r, autoAlpha: 0, scale: 0.7 })
    })
    tl.to(cardEls, { x: 0, y: 0, rotation: (i) => (i - cardEls.length / 2) * 2, autoAlpha: 1, scale: 1, duration: 0.7, stagger: 0.04, ease: 'back.out(1.2)' })
      .to(cardEls, { rotation: (i) => (i - cardEls.length / 2) * 1.2, scale: 0.92, duration: 0.3, ease: 'power2.inOut' })
      .to(cardEls, {
        x: (i) => Math.cos((i / cardEls.length) * Math.PI * 2 - Math.PI / 2) * 130,
        y: (i) => Math.sin((i / cardEls.length) * Math.PI * 2 - Math.PI / 2) * 150,
        rotation: (i) => Math.sin((i / cardEls.length) * Math.PI * 2) * 10,
        autoAlpha: 1, scale: 0.82, duration: 0.7, stagger: 0.02, ease: 'power3.inOut'
      })
      .to(cardEls, { autoAlpha: 0, duration: 0.35, stagger: 0.01 }, '+=0.15')
    tl.to(headline.children, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }, '-=0.2')
      .call(() => setIntroDone(true))
    return () => { tl.kill() }
  }, [isMobile, introDone])

  useEffect(() => {
    const cx = window.innerWidth / 2, cy = window.innerHeight * 0.52
    cards.current = items.map((c, i) => ({
      id: c.id, x: cx, y: cy, z: -200, rx: 0, ry: 0, rz: (Math.sin(i * 91.7) * 12), s: 0.15, o: 0, open: 0,
      vx: 0, vy: 0, vz: 0, vrx: 0, vry: 0, vrz: 0, vs: 0, vo: 0, vopen: 0,
      slot: i, hover: false, drag: false, seed: Math.sin(i * 91.7) * 0.5 + 0.5,
    }))
    let i = 0
    const release = () => {
      if (i >= cards.current.length) return
      const c = cards.current[i++]
      c.vx = (Math.random() - 0.5) * 900; c.vy = (Math.random() - 0.8) * 700; c.vz = 300; c.vrz = (Math.random() - 0.5) * 120
      setTimeout(release, 70)
    }
    const t = setTimeout(release, 250)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => { const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') setFocus(null) }; window.addEventListener('keydown', onEsc); return () => window.removeEventListener('keydown', onEsc) }, [])
  useEffect(() => {
    const onMove = (e: PointerEvent) => { const p = ptr.current; p.vx = e.clientX - p.lastX; p.vy = e.clientY - p.lastY; p.lastX = e.clientX; p.lastY = e.clientY; p.x = e.clientX; p.y = e.clientY }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    if (isMobile) return
    const wrap = wrapRef.current; if (!wrap) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const tick = (now: number) => {
      const dt = Math.min(((last.current || now) - 0 ? (now - last.current) : 16) / 1000, 0.033)
      last.current = now
      const r = wrap.getBoundingClientRect(), W = r.width, H = r.height
      const cx = W / 2, cy = H * 0.56
      const mobile = W < 760
      const BW = mobile ? Math.min(W * 0.28, 132) : clamp(W * 0.122, 124, 210)
      const BH = BW * 1.327
      const ring = buildRing(W * (mobile ? 0.38 : 0.36), H * (mobile ? 0.30 : 0.32))
      if (!reduce && !focus) phase.current += phaseV.current * dt
      phaseV.current *= Math.pow(0.93, dt * 60)
      if (Math.abs(phaseV.current) < 0.001) phaseV.current = 0.035 * Math.sign(phaseV.current || 1)

      const mx = (ptr.current.x - r.left) / W, my = (ptr.current.y - r.top) / H
      const visible = new Set(filtered.map((c) => c.id))

      for (let i = 0; i < cards.current.length; i++) {
        const c = cards.current[i], item = items[i]
        const isVisible = visible.has(item.id)
        const inFocus = focus === item.id
        let tx = c.x, ty = c.y, tz = 0, trx = 0, try_ = 0, trz = 0, ts = 1, to = isVisible ? 1 : 0, topen = 0

        if (focus) {
          if (inFocus) {
            const fs = Math.min(mobile ? 1 : 1.6, (H * (mobile ? 0.42 : 0.56)) / BH)
            tx = mobile ? cx : Math.max(BW * fs * 1.5 + 30, W * 0.53 - (BW * fs) / 2 - 24)
            ty = mobile ? H * 0.28 : H * 0.5
            tz = 120; trx = (my - 0.5) * -4; try_ = -12 + (mx - 0.5) * 6; trz = 0; ts = fs; to = 1; topen = 0.92
          } else {
            const ang = Math.atan2(c.y - cy, c.x - cx)
            tx = cx + Math.cos(ang) * W * 0.62; ty = cy + Math.sin(ang) * H * 0.62; tz = -120; to = 0; ts = 0.6
          }
        } else {
          const activeSlots = items.map((it, idx) => visible.has(it.id) ? idx : -1).filter((x) => x >= 0)
          const posInActive = activeSlots.indexOf(i)
          if (posInActive >= 0) {
            const frac = posInActive / Math.max(activeSlots.length, 1)
            const dist = ((frac * ring.total) + (phase.current / TAU) * ring.total) % ring.total
            const p = sampleRing(ring, dist)
            const depth = 0.6 + c.seed * 0.8
            tx = cx + p.x + (mx - 0.5) * -38 * depth
            ty = cy + p.y + (my - 0.5) * -26 * depth + (reduce ? 0 : Math.sin(now * 0.0007 + i * 1.7) * 5)
            tz = (Math.sin(frac * TAU + phase.current) + 1) * 36 - 18
            trx = (my - 0.5) * -14; try_ = (mx - 0.5) * 18; trz = Math.sin(now * 0.0005 + i) * 4 + (c.seed - 0.5) * 8
            ts = 0.88 + depth * 0.1; to = 0.78 + depth * 0.22
            tx = clamp(tx, BW * 0.45, W - BW * 0.45)
            ty = clamp(ty, BH * 0.45, H - BH * 0.45)
            // repel
            const dx = c.x - (ptr.current.x - r.left), dy = c.y - (ptr.current.y - r.top), dd = Math.hypot(dx, dy) || 1
            if (dd < BW * 1.25) { const push = (1 - dd / (BW * 1.25)) * BW * 0.35; tx += (dx / dd) * push; ty += (dy / dd) * push }
            if (c.hover && !c.drag) { tz = 70; ts += 0.07; trz *= 0.45; topen = 0.06; to = 1 }
          } else { ty = H + BH * 1.2; to = 0; ts = 0.7; trz = c.rz + 15 }
        }

        if (c.drag) { tx = ptr.current.x - r.left; ty = ptr.current.y - r.top; tz = 110; ts = 1.1; to = 1; trx = -ptr.current.vy * 3; try_ = ptr.current.vx * 3; trz = (c.seed - 0.5) * 8 + ptr.current.vx * 2.2 }

        const sub = 4, sdt = dt / sub
        for (let k = 0; k < sub; k++) {
          ;[c.x, c.vx] = spring(c.x, c.vx, tx, c.drag ? 220 : K.x, c.drag ? 28 : D.x, sdt)
          ;[c.y, c.vy] = spring(c.y, c.vy, ty, c.drag ? 220 : K.y, c.drag ? 28 : D.y, sdt)
          ;[c.z, c.vz] = spring(c.z, c.vz, tz, K.z, D.z, sdt)
          ;[c.rx, c.vrx] = spring(c.rx, c.vrx, trx, K.rx, D.rx, sdt)
          ;[c.ry, c.vry] = spring(c.ry, c.vry, try_, K.ry, D.ry, sdt)
          ;[c.rz, c.vrz] = spring(c.rz, c.vrz, trz, K.rz, D.rz, sdt)
          ;[c.s, c.vs] = spring(c.s, c.vs, ts, K.s, D.s, sdt)
          ;[c.o, c.vo] = spring(c.o, c.vo, to, K.o, D.o, sdt)
          ;[c.open, c.vopen] = spring(c.open, c.vopen, topen, K.open, D.open, sdt)
        }

        const el = elsRef.current[i]
        if (el) {
          el.style.width = BW + 'px'; el.style.height = BH + 'px'
          el.style.transform = `translate3d(${c.x - BW / 2}px,${c.y - BH / 2}px,${c.z}px) rotateZ(${c.rz}deg) rotateX(${c.rx}deg) rotateY(${c.ry}deg) scale(${c.s})`
          el.style.opacity = String(clamp(c.o, 0, 1))
          el.style.zIndex = String(100 + Math.round(c.z + c.s * 30))
          el.style.pointerEvents = c.o < 0.04 ? 'none' : 'auto'
          el.style.setProperty('--open', String(clamp(c.open, 0, 1)))
          el.style.setProperty('--shine-x', `${50 + c.ry * 1.6}%`)
          el.style.setProperty('--shine-y', `${35 - c.rx * 1.4}%`)
        }
      }
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [focus, filtered, isMobile])

  const onWheel = (e: React.WheelEvent) => { if (!focus) phaseV.current += e.deltaY * 0.00009 }
  const pick = (i: number, e: RP) => {
    if (focus) return
    const r = wrapRef.current!.getBoundingClientRect()
    drag.current = { i, ox: e.clientX - r.left - cards.current[i].x, oy: e.clientY - r.top - cards.current[i].y, sx: e.clientX, sy: e.clientY, moved: false }
    cards.current[i].drag = true
    setTip(null)
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const move = (e: RP) => {
    const p = ptr.current; p.vx = e.clientX - p.lastX; p.vy = e.clientY - p.lastY; p.lastX = e.clientX; p.lastY = e.clientY; p.x = e.clientX; p.y = e.clientY
    if (drag.current) { if (Math.hypot(e.clientX - drag.current.sx, e.clientY - drag.current.sy) > 6) drag.current.moved = true }
    if (tip) setTip({ ...tip, x: e.clientX, y: e.clientY })
  }
  const drop = (i: number, e?: RP) => {
    const c = cards.current[i]; if (!c) return
    if (e) { try { (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId) } catch {} }
    const d = drag.current
    c.drag = false
    if (d && d.moved) {
      c.vx = ptr.current.vx * 60; c.vy = ptr.current.vy * 60
      const msgs = ['Nice throw.', 'It always comes back.', 'Gravity: optional.']
      toast(msgs[Math.floor(Math.random() * msgs.length)])
    } else if (d && !d.moved) {
      if (focus === c.id) nav(`/course/${c.id}`); else setFocus(c.id)
    }
    drag.current = null
  }

  const focusItem = focus ? items.find((c) => c.id === focus) : null
  const stepFocus = (d: number) => { const list = filtered; if (!list.length) return; const cur = list.findIndex((c) => c.id === focus); setFocus(list[(cur + d + list.length) % list.length].id) }

  return (
    <section ref={wrapRef} onWheel={onWheel} className={cn("relative w-full select-none h-[100svh] min-h-[560px] md:min-h-[680px] overflow-hidden", focus && "z-[150]")} style={{ perspective: '1900px' }}>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(217,239,130,.16), transparent 55%)' }} />

      {isMobile && !introDone && (
        <div ref={introRef} className="absolute inset-0 z-[160] bg-[var(--paper)] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(217,239,130,.16), transparent 55%)' }} />
          {items.slice(0, 8).map((c, i) => (
            <div key={c.id} data-intro-card className="absolute w-[104px] h-[138px] rounded-[12px] shadow-xl opacity-0 overflow-hidden" style={{ left: '50%', top: '50%', marginLeft: '-52px', marginTop: '-69px', zIndex: 20 - i, background: c.coverColor }}>
              <img src={c.thumbnail} alt="" className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-55" />
              <div className="absolute inset-0" style={{ background: `linear-gradient(180deg,transparent 28%,${c.coverColor}cc 72%,${c.coverColor} 100%)` }} />
              <div className="absolute inset-0 p-2.5 flex flex-col justify-between text-white">
                <span className="text-[8px] uppercase tracking-[0.14em] opacity-80">{c.category.split(' ')[0]}</span>
                <div><div className="font-display font-bold text-[11px] leading-[1.05] tracking-[-0.03em]">{c.title}</div><div className="mt-1 text-[9px] opacity-85">{c.instructor}</div></div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div ref={headlineRef} className={cn('absolute z-30 left-1/2 -translate-x-1/2 w-full max-w-[min(92vw,42rem)] px-4 transition-all duration-700 pointer-events-none', isMobile ? 'bottom-[7%]' : 'top-[52%] md:top-[54%] -translate-y-1/2', focus ? 'opacity-0 translate-y-6' : '')}>
        <div className="flex flex-col items-center text-center">
          <h1 className="font-display font-extrabold tracking-[-0.045em] leading-[0.92] text-[clamp(2rem,6vw,5rem)] max-w-[8ch]">
            <span className="block">She’s done it. Now you.</span>
          </h1>
          <p className="mt-3 md:mt-4 text-[clamp(0.85rem,1.3vw,1.05rem)] text-[var(--mute)] max-w-[30ch]">Learn new skills from women who know them. Share what you know. Build what comes next.</p>
          <div className="mt-4 md:mt-5 flex flex-wrap items-center justify-center gap-2 md:gap-3 pointer-events-auto">
            <button onClick={() => nav('/explore')} className="pill pill-primary !px-5 md:!px-6 !py-2.5 md:!py-3 text-sm font-medium">Explore Courses</button>
            <button onClick={() => nav('/teach')} className="pill !px-5 md:!px-6 !py-2.5 md:!py-3 text-sm font-medium">Start Teaching</button>
          </div>
        </div>
      </div>

      <div className={cn("absolute top-24 left-6 md:left-10 z-20 text-xs text-[var(--mute)] hidden sm:block", focus && 'opacity-0 pointer-events-none')}>2,400+ learners · 186+ instructors</div>
      <div className={cn("absolute bottom-8 left-6 md:left-10 z-20 text-xs text-[var(--mute)] hidden sm:block", focus && 'opacity-0 pointer-events-none')}>Drag to throw · Scroll to spin · Click to open</div>


      <div className={cn('absolute left-1/2 -translate-x-1/2 z-30 gap-2 px-4 w-full max-w-3xl bottom-20 md:bottom-20 overflow-x-auto md:overflow-visible md:flex-wrap md:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:w-auto md:bg-white/30 md:backdrop-blur-md md:border md:border-white/40 md:rounded-full md:py-2.5 md:px-4 md:shadow-sm', isMobile ? 'hidden' : 'flex', focus && 'opacity-0 pointer-events-none')}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter..." className="px-3 md:px-4 py-2 rounded-full border border-[var(--line)] bg-white/70 backdrop-blur-sm text-sm outline-none w-28 md:w-44 shrink-0" aria-label="Filter courses" />
        {cats.slice(0, 5).map((cat) => <button key={cat} onClick={() => setActiveCat(cat)} className={cn('px-3 py-2 rounded-full text-xs border shrink-0 whitespace-nowrap', activeCat === cat ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]' : 'bg-white/60 border-[var(--line)] text-[var(--mute)]')}>{cat}</button>)}
      </div>

      {isMobile ? (
        <div className={cn("absolute inset-x-0 top-[8%] bottom-[36%] z-20 transition-opacity duration-500", focus ? "opacity-0 pointer-events-none" : "")}>
          <CircularGallery
            items={items.map((c, i) => ({ image: cardImgs[i] || c.thumbnail, text: c.title, description: c.instructor, alt: c.title }))}
            bend={3}
            textColor="#1b1b1b"
            borderRadius={0.06}
            itemAspect={0.754}
            scrollEase={0.05}
            showTitles={false}
            autoScroll={0.6}
            openOnClick={false}
            onItemClick={(_item: any, index: number) => setFocus(items[index].id)}
          />
        </div>
      ) : (
        <div className="absolute inset-0 z-20" style={{ transformStyle: 'preserve-3d' }}>
          {items.map((course, i) => (
            <div key={course.id} ref={(el) => { elsRef.current[i] = el }} className="absolute top-0 left-0 cursor-grab active:cursor-grabbing" style={{ transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
              onPointerDown={(e) => pick(i, e)} onPointerMove={move} onPointerUp={(e) => drop(i, e)} onPointerCancel={(e) => drop(i, e)}
              onMouseEnter={(e) => { cards.current[i].hover = true; setTip({ x: e.clientX, y: e.clientY, i }) }}
              onMouseLeave={() => { cards.current[i].hover = false; setTip(null) }}
              role="button" tabIndex={0} aria-label={`${course.title} by ${course.instructor}`} onKeyDown={(e) => e.key === 'Enter' && (focus === course.id ? nav(`/course/${course.id}`) : setFocus(course.id))}>
              <div className="relative w-full h-full rounded-[14px] shadow-[0_18px_50px_rgba(20,20,20,.18)]" style={{ transformStyle: 'preserve-3d' }}>
                <div className="absolute inset-0 rounded-[14px] overflow-hidden" style={{ backfaceVisibility: 'hidden', background: course.coverColor }}>
                  <img src={course.thumbnail} alt="" className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-55" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(180deg,transparent 28%,${course.coverColor}cc 72%,${course.coverColor} 100%)` }} />
                  <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
                    <div className="flex justify-between items-start gap-2"><span className="text-[10px] uppercase tracking-[0.18em] opacity-80">{course.category.split(' ')[0]}</span><span className="text-[10px] px-2 py-1 rounded-full bg-white/20 backdrop-blur-sm">{formatPrice(course.price)}</span></div>
                    <div><div className="font-display font-bold text-[clamp(0.95rem,1.4vw,1.35rem)] leading-[1.05] tracking-[-0.03em]">{course.title}</div><div className="mt-2 text-[11px] opacity-85">{course.instructor}</div><div className="mt-2 flex items-center gap-2 text-[10px] opacity-75"><span>★ {course.rating}</span><span>{course.duration}</span></div></div>
                  </div>
                  <div className="absolute inset-y-0 left-0 w-[35%] bg-gradient-to-r from-white/20 to-transparent pointer-events-none" />
                  <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at var(--shine-x,50%) var(--shine-y,35%), rgba(255,255,255,.55), rgba(255,255,255,.12) 22%, rgba(255,255,255,0) 48%), linear-gradient(115deg, rgba(255,255,255,.22) 0%, rgba(255,255,255,0) 32%, rgba(255,255,255,.14) 50%, rgba(255,255,255,0) 68%)', mixBlendMode: 'screen', opacity: 0.9 }} />
                  <div className="absolute inset-0 rounded-[14px] pointer-events-none" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.18), inset 0 1px 0 rgba(255,255,255,.35), inset 0 -18px 30px rgba(0,0,0,.12)' }} />
                </div>
                <div className="absolute inset-0 rounded-[14px]" style={{ transform: 'translateZ(-12px) rotateY(180deg)', backfaceVisibility: 'hidden', background: `linear-gradient(160deg,${course.coverAccent},${course.coverColor})` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {tip && !focus && tip.i < items.length && (
        <div className="fixed z-[120] px-3 py-2 rounded-full bg-[var(--ink)] text-[var(--paper)] text-xs pointer-events-none" style={{ left: tip.x + 14, top: tip.y + 14 }}>
          <span className="font-medium">{items[tip.i].title}</span> <span className="opacity-70">by {items[tip.i].instructor}</span>
        </div>
      )}

      {focusItem && (
        <>
          <button type="button" onPointerDown={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); setFocus(null) }} className="absolute top-24 left-4 md:left-6 z-[300] w-11 h-11 rounded-full bg-[var(--ink)] text-[var(--paper)] flex items-center justify-center text-lg cursor-pointer shadow-lg" aria-label="Close">×</button>
          {isMobile && (
            <div className="absolute inset-x-0 top-[12%] z-[120] flex justify-center px-4 pointer-events-none">
              <div className="relative w-[min(60vw,210px)] aspect-[0.754] rounded-[14px] shadow-2xl overflow-hidden" style={{ background: focusItem.coverColor }}>
                <img src={focusItem.thumbnail} alt="" className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-55" />
                <div className="absolute inset-0" style={{ background: `linear-gradient(180deg,transparent 28%,${focusItem.coverColor}cc 72%,${focusItem.coverColor} 100%)` }} />
                <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
                  <span className="text-[10px] uppercase tracking-[0.18em] opacity-80">{focusItem.category.split(' ')[0]}</span>
                  <div><div className="font-display font-bold text-[1.1rem] leading-[1.05] tracking-[-0.03em]">{focusItem.title}</div><div className="mt-2 text-[11px] opacity-85">{focusItem.instructor}</div></div>
                </div>
              </div>
            </div>
          )}
          <div className="fixed z-[120] left-4 right-4 md:left-[57%] md:right-auto top-[54%] md:top-1/2 md:-translate-y-1/2 max-w-[520px] md:pr-6 max-h-[40dvh] md:max-h-none overflow-y-auto md:overflow-visible pb-16 md:pb-0">
            <p className="text-[11px] md:text-xs uppercase tracking-[0.22em] text-[var(--mute)]">{focusItem.category} · {focusItem.difficulty}</p>
            <h2 className="font-display font-semibold tracking-[-0.04em] leading-[0.95] mt-2 md:mt-3 text-[clamp(28px,7vw,62px)]">{focusItem.title}</h2>
            <p className="mt-1 md:mt-2 text-sm md:text-base text-[var(--mute)]">by {focusItem.instructor}</p>
            <div className="mt-3 md:mt-5 py-3 md:py-4 border-y border-[var(--line)] flex gap-4 md:gap-6 text-sm"><div><div className="text-[var(--mute)] text-[11px] md:text-xs uppercase tracking-[0.14em]">Lessons</div><div className="mt-1 font-medium">{focusItem.lessonsCount}</div></div><div><div className="text-[var(--mute)] text-[11px] md:text-xs uppercase tracking-[0.14em]">Duration</div><div className="mt-1 font-medium">{focusItem.duration}</div></div><div><div className="text-[var(--mute)] text-[11px] md:text-xs uppercase tracking-[0.14em]">Score</div><div className="mt-1 font-medium">★ {focusItem.rating}</div></div></div>
            <p className="mt-3 md:mt-5 text-sm md:text-[15px] leading-relaxed text-[var(--mute)] max-w-[52ch]">{focusItem.shortDescription}</p>
            <div className="mt-4 md:mt-7 flex flex-wrap gap-2 md:gap-3"><button onClick={() => nav(`/course/${focusItem.id}`)} className="pill pill-primary !px-5 md:!px-6 !py-2.5 md:!py-3 text-sm">View course</button><button onClick={() => toggleShelf(focusItem.id)} className="pill !px-5 md:!px-6 !py-2.5 md:!py-3 text-sm">{isSaved(focusItem.id) ? 'On your shelf ✓' : 'Add to shelf'}</button></div>
          </div>
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[130] flex gap-2">
            <button onClick={() => stepFocus(-1)} className="w-11 h-11 rounded-full border border-[var(--line)] bg-white/70">←</button>
            <button onClick={() => stepFocus(1)} className="w-11 h-11 rounded-full border border-[var(--line)] bg-white/70">→</button>
          </div>
        </>
      )}
    </section>
  )
}
