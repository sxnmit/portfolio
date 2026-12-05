'use client'

import { useEffect, useRef, useState } from 'react'
import { Ball, ballColors } from '@/components/ball'
import { projects } from '@/lib/content'

type Body = { n: number; x: number; y: number; vx: number; vy: number; out: boolean }
type Engine = { shootAt: (n: number) => void; rack: () => void }

const R = 17 // ball radius, in table units
const RAIL = 34
const SUBSTEPS = 4
const FRICTION = 0.9965 // drag, per substep
const ROLL = 90 // constant rolling resistance, units per second squared
const MAX_SPEED = 1800

const byBall = new Map(projects.map((p) => [p.ball as number, p]))

export function PoolTable() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<Engine | null>(null)
  const [sunk, setSunk] = useState<number[]>([])
  const [note, setNote] = useState<'start' | 'scratch' | 'sunk'>('start')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let W = 1000
    let H = 470
    let scale = 1
    let balls: Body[] = []
    let aim: { x: number; y: number } | null = null
    let frame = 0
    let last = 0

    // Capture radius is generous on purpose: this is a toy, not a simulator.
    const pockets = () => [
      { x: 0, y: 0, r: 46 },
      { x: W / 2, y: -4, r: 36 },
      { x: W, y: 0, r: 46 },
      { x: 0, y: H, r: 46 },
      { x: W / 2, y: H + 4, r: 36 },
      { x: W, y: H, r: 46 },
    ]

    const rack = () => {
      const ax = W * 0.68
      const ay = H / 2
      const dx = R * 2 * 0.88
      const spots = [
        [0, 0],
        [1, -0.5],
        [1, 0.5],
        [2, -1],
        [2, 0],
        [2, 1],
      ]
      balls = [
        { n: 0, x: W * 0.24, y: H / 2, vx: 0, vy: 0, out: false },
        ...spots.map(([col, row], i) => ({
          n: i + 1,
          x: ax + col * dx,
          y: ay + row * (R * 2 + 0.5),
          vx: 0,
          vy: 0,
          out: false,
        })),
      ]
      setSunk([])
      setNote('start')
      draw()
    }

    const cue = () => balls[0]
    const moving = () => balls.some((b) => !b.out && (b.vx !== 0 || b.vy !== 0))

    const draw = () => {
      const dpr = window.devicePixelRatio || 1
      ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0)
      const fullW = W + RAIL * 2
      const fullH = H + RAIL * 2
      ctx.clearRect(0, 0, fullW, fullH)

      // Rail, cushion, cloth
      ctx.fillStyle = '#6b4226'
      ctx.beginPath()
      ctx.roundRect(0, 0, fullW, fullH, 30)
      ctx.fill()
      ctx.fillStyle = '#134e86'
      ctx.beginPath()
      ctx.roundRect(RAIL - 10, RAIL - 10, W + 20, H + 20, 12)
      ctx.fill()
      ctx.fillStyle = '#1d6fb8'
      ctx.fillRect(RAIL, RAIL, W, H)

      // Diamond sights on the rails
      ctx.fillStyle = '#eadcc6'
      for (let k = 1; k < 8; k++) {
        if (k === 4) continue
        for (const y of [RAIL / 2 - 3, fullH - RAIL / 2 + 3]) {
          ctx.beginPath()
          ctx.arc(RAIL + (W * k) / 8, y, 3, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      for (let k = 1; k < 4; k++) {
        for (const x of [RAIL / 2 - 3, fullW - RAIL / 2 + 3]) {
          ctx.beginPath()
          ctx.arc(x, RAIL + (H * k) / 4, 3, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      ctx.translate(RAIL, RAIL)

      ctx.fillStyle = '#0c1626'
      for (const p of pockets()) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, 27, 0, Math.PI * 2)
        ctx.fill()
      }

      // Aim line
      const c = cue()
      if (aim && c && !c.out && !moving()) {
        ctx.strokeStyle = 'rgba(255,255,255,0.75)'
        ctx.lineWidth = 2
        ctx.setLineDash([8, 8])
        ctx.beginPath()
        ctx.moveTo(c.x, c.y)
        ctx.lineTo(aim.x, aim.y)
        ctx.stroke()
        ctx.setLineDash([])
        ctx.beginPath()
        ctx.arc(aim.x, aim.y, R, 0, Math.PI * 2)
        ctx.stroke()
      }

      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = `700 ${R * 0.78}px "Hanken Grotesk Variable", sans-serif`
      for (const b of balls) {
        if (b.out) continue
        ctx.fillStyle = 'rgba(8,20,40,0.28)'
        ctx.beginPath()
        ctx.arc(b.x + 2, b.y + 4, R, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = b.n === 0 ? '#fbfaf5' : ballColors[b.n]
        ctx.beginPath()
        ctx.arc(b.x, b.y, R, 0, Math.PI * 2)
        ctx.fill()
        if (b.n > 0) {
          ctx.fillStyle = '#fff'
          ctx.beginPath()
          ctx.arc(b.x, b.y, R * 0.52, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = '#12233d'
          ctx.fillText(String(b.n), b.x, b.y + 0.5)
        }
      }
    }

    const step = (dt: number) => {
      const holes = pockets()
      for (const b of balls) {
        if (b.out) continue
        b.x += b.vx * dt
        b.y += b.vy * dt
        const speed = Math.hypot(b.vx, b.vy)
        const slowed = speed * FRICTION - ROLL * dt
        if (slowed <= 0) {
          b.vx = 0
          b.vy = 0
        } else if (speed > 0) {
          b.vx *= slowed / speed
          b.vy *= slowed / speed
        }

        const hole = holes.find((p) => Math.hypot(b.x - p.x, b.y - p.y) < p.r)
        if (hole) {
          b.out = true
          b.vx = 0
          b.vy = 0
          if (b.n > 0) {
            setSunk((s) => (s.includes(b.n) ? s : [...s, b.n]))
            setNote('sunk')
          }
          continue
        }

        if (b.x < R) {
          b.x = R
          b.vx = Math.abs(b.vx) * 0.8
        } else if (b.x > W - R) {
          b.x = W - R
          b.vx = -Math.abs(b.vx) * 0.8
        }
        if (b.y < R) {
          b.y = R
          b.vy = Math.abs(b.vy) * 0.8
        } else if (b.y > H - R) {
          b.y = H - R
          b.vy = -Math.abs(b.vy) * 0.8
        }
      }

      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i]
          const b = balls[j]
          if (a.out || b.out) continue
          const dx = b.x - a.x
          const dy = b.y - a.y
          const d = Math.hypot(dx, dy)
          if (d === 0 || d >= R * 2) continue
          const nx = dx / d
          const ny = dy / d
          const overlap = (R * 2 - d) / 2
          a.x -= nx * overlap
          a.y -= ny * overlap
          b.x += nx * overlap
          b.y += ny * overlap
          const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
          if (rel > 0) continue
          const impulse = rel * 0.98
          a.vx += impulse * nx
          a.vy += impulse * ny
          b.vx -= impulse * nx
          b.vy -= impulse * ny
        }
      }
    }

    const respotCue = () => {
      const c = cue()
      c.out = false
      c.x = W * 0.24
      c.y = H / 2
      // Nudge along the head string until the spot is free.
      while (balls.some((b) => b !== c && !b.out && Math.hypot(b.x - c.x, b.y - c.y) < R * 2)) {
        c.y += R * 2
        if (c.y > H - R) c.y = R
      }
    }

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30) / SUBSTEPS
      last = now
      for (let i = 0; i < SUBSTEPS; i++) step(dt)
      if (moving()) {
        draw()
        frame = requestAnimationFrame(tick)
        return
      }
      frame = 0
      if (cue().out) {
        respotCue()
        setNote((n) => (n === 'sunk' ? n : 'scratch'))
      }
      draw()
    }

    const shoot = (tx: number, ty: number, power?: number) => {
      const c = cue()
      if (moving() || c.out) return
      const dx = tx - c.x
      const dy = ty - c.y
      const d = Math.hypot(dx, dy)
      if (d < 1) return
      const speed = power ?? Math.min(MAX_SPEED, Math.max(500, d * 3.4))
      c.vx = (dx / d) * speed
      c.vy = (dy / d) * speed
      aim = null
      last = performance.now()
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const toTable = (e: PointerEvent | MouseEvent) => {
      const box = canvas.getBoundingClientRect()
      return {
        x: (e.clientX - box.left) / scale - RAIL,
        y: (e.clientY - box.top) / scale - RAIL,
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      aim = toTable(e)
      if (!frame) draw()
    }
    const onLeave = () => {
      aim = null
      if (!frame) draw()
    }
    const onClick = (e: MouseEvent) => {
      const p = toTable(e)
      shoot(p.x, p.y)
    }

    const resize = () => {
      const width = canvas.clientWidth
      if (!width) return
      const narrow = width < 560
      const nextW = narrow ? 600 : 1000
      const nextH = narrow ? 380 : 470
      const changed = nextW !== W || nextH !== H || balls.length === 0
      W = nextW
      H = nextH
      scale = width / (W + RAIL * 2)
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round((H + RAIL * 2) * scale * dpr)
      canvas.style.aspectRatio = `${W + RAIL * 2} / ${H + RAIL * 2}`
      if (changed) {
        cancelAnimationFrame(frame)
        frame = 0
        rack()
      } else {
        draw()
      }
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    document.fonts?.ready.then(() => {
      if (!frame) draw()
    })

    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    canvas.addEventListener('click', onClick)

    engineRef.current = {
      rack: () => {
        cancelAnimationFrame(frame)
        frame = 0
        rack()
      },
      shootAt: (n) => {
        const target = balls.find((b) => b.n === n && !b.out)
        const c = cue()
        if (!target || c.out) return
        // Aim at the "ghost ball" spot that sends the target toward the
        // pocket needing the thinnest cut. Fall back to a straight hit.
        let best = { x: target.x, y: target.y, cut: Math.PI / 2.6 }
        for (const p of pockets()) {
          const px = Math.min(Math.max(p.x, 12), W - 12)
          const py = Math.min(Math.max(p.y, 12), H - 12)
          const d = Math.hypot(px - target.x, py - target.y) || 1
          const ux = (px - target.x) / d
          const uy = (py - target.y) / d
          const gx = target.x - ux * R * 2
          const gy = target.y - uy * R * 2
          const gd = Math.hypot(gx - c.x, gy - c.y) || 1
          const cut = Math.acos(((gx - c.x) / gd) * ux + ((gy - c.y) / gd) * uy)
          if (cut < best.cut) best = { x: gx, y: gy, cut }
        }
        shoot(best.x, best.y, MAX_SPEED * 0.75)
      },
    }

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('click', onClick)
      engineRef.current = null
    }
  }, [])

  const remaining = projects.map((p) => p.ball as number).filter((n) => !sunk.includes(n))
  const next = remaining[0]
  const lastSunk = sunk.length ? byBall.get(sunk[sunk.length - 1]) : undefined
  const cleared = remaining.length === 0

  return (
    <div>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="A pool table with a cue ball and six numbered balls, one for each project. Click the table or use the Shoot button to play."
        className="block w-full cursor-crosshair touch-manipulation select-none"
        style={{ aspectRatio: '1068 / 538' }}
      />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p aria-live="polite" className="min-h-[1.6em] text-slate">
          {cleared ? (
            <>Table cleared. That is everything on the list below.</>
          ) : note === 'sunk' && lastSunk ? (
            <>
              You sank the {lastSunk.ball}. That one is{' '}
              <a className="link font-semibold text-ink" href={`#${lastSunk.slug}`}>
                {lastSunk.name}
              </a>
              .
            </>
          ) : note === 'scratch' ? (
            <>Scratch. The cue ball is back on its spot.</>
          ) : (
            <>Click anywhere on the table to shoot. Every ball is something I built.</>
          )}
        </p>
        <div className="flex gap-3">
          {!cleared && (
            <button
              type="button"
              className="button button-plain cursor-pointer text-[0.95rem]"
              onClick={() => engineRef.current?.shootAt(next)}
            >
              Shoot at the {next}
            </button>
          )}
          <button
            type="button"
            className="button button-plain cursor-pointer text-[0.95rem]"
            onClick={() => engineRef.current?.rack()}
          >
            Rack again
          </button>
        </div>
      </div>

      <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-3 border-t border-line pt-5">
        {projects.map((p) => {
          const isSunk = sunk.includes(p.ball)
          return (
            <li key={p.slug}>
              <a href={`#${p.slug}`} className="group flex items-center gap-2 font-semibold">
                <Ball number={p.ball} size={24} sunk={isSunk} />
                <span className="link decoration-transparent group-hover:decoration-felt">
                  {p.name}
                </span>
                {isSunk && <span className="sr-only">(sunk)</span>}
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
