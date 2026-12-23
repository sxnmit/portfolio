'use client'

import { useEffect, useRef, useState } from 'react'
import { Ball, ballColors } from '@/components/ball'
import { roles } from '@/lib/content'

type Body = { n: number; x: number; y: number; vx: number; vy: number; out: boolean }
type Engine = { shootAt: (n: number) => void; rack: () => void }

// Table units. The canvas scales these to whatever width it is given.
const W = 640
const H = 350
const RAIL = 28
const R = 17
const SUBSTEPS = 4
const FRICTION = 0.9965 // drag, per substep
const ROLL = 90 // constant rolling resistance, units per second squared
const MAX_SPEED = 1800
const CUE_SPOT = { x: W * 0.24, y: H / 2 }

// Capture radius is generous on purpose: this is a toy, not a simulator.
const POCKETS = [
  { x: 0, y: 0, r: 44 },
  { x: W / 2, y: -4, r: 34 },
  { x: W, y: 0, r: 44 },
  { x: 0, y: H, r: 44 },
  { x: W / 2, y: H + 4, r: 34 },
  { x: W, y: H, r: 44 },
]

// Six balls racked as a triangle, lowest number nearest the cue ball.
// Columns are 0.87 of a ball apart (sin 60) so the rack sits tight.
const RACK = [
  [0, 0],
  [0.87, -0.5],
  [0.87, 0.5],
  [1.74, -1],
  [1.74, 0],
  [1.74, 1],
]

const byBall = new Map(roles.map((r) => [r.ball as number, r]))
const easeOutBack = (t: number) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))

/** The pool table in the hero, plus the role it is currently showing. */
export function ExperienceTable() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<Engine | null>(null)
  const [selected, setSelected] = useState<number>(roles[0].ball)
  const [sunk, setSunk] = useState<number[]>([])
  const [note, setNote] = useState<'start' | 'scratch' | 'sunk'>('start')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let scale = 1
    let balls: Body[] = []
    let aim: { x: number; y: number } | null = null
    let frame = 0
    let last = 0
    let introAt: number | null = null // when the rack-up animation starts

    const cue = () => balls[0]
    const moving = () => balls.some((b) => !b.out && (b.vx !== 0 || b.vy !== 0))

    const draw = (now = performance.now()) => {
      const dpr = window.devicePixelRatio || 1
      ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0)
      const fullW = W + RAIL * 2
      const fullH = H + RAIL * 2
      ctx.clearRect(0, 0, fullW, fullH)

      // Rail, cushion, cloth
      ctx.fillStyle = '#6b4226'
      ctx.beginPath()
      ctx.roundRect(0, 0, fullW, fullH, 24)
      ctx.fill()
      ctx.fillStyle = '#134e86'
      ctx.beginPath()
      ctx.roundRect(RAIL - 8, RAIL - 8, W + 16, H + 16, 10)
      ctx.fill()
      ctx.fillStyle = '#1d6fb8'
      ctx.fillRect(RAIL, RAIL, W, H)

      // Diamond sights on the rails
      ctx.fillStyle = '#eadcc6'
      for (let k = 1; k < 8; k++) {
        if (k === 4) continue
        for (const y of [RAIL / 2 - 3, fullH - RAIL / 2 + 3]) {
          ctx.beginPath()
          ctx.arc(RAIL + (W * k) / 8, y, 2.5, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      for (let k = 1; k < 4; k++) {
        for (const x of [RAIL / 2 - 3, fullW - RAIL / 2 + 3]) {
          ctx.beginPath()
          ctx.arc(x, RAIL + (H * k) / 4, 2.5, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      ctx.translate(RAIL, RAIL)

      ctx.fillStyle = '#0c1626'
      for (const p of POCKETS) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, 23, 0, Math.PI * 2)
        ctx.fill()
      }

      const c = cue()
      if (aim && c && !c.out && !moving() && introAt === null) {
        ctx.strokeStyle = 'rgba(255,255,255,0.75)'
        ctx.lineWidth = 2
        ctx.setLineDash([7, 7])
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
      for (const b of balls) {
        if (b.out) continue
        // During the rack-up, balls pop in one after another.
        const grow =
          introAt === null ? 1 : easeOutBack(clamp01((now - introAt - b.n * 110) / 420))
        if (introAt !== null && now < introAt + b.n * 110) continue
        const r = R * grow
        ctx.fillStyle = 'rgba(8,20,40,0.28)'
        ctx.beginPath()
        ctx.arc(b.x + 2, b.y + 4, r, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = b.n === 0 ? '#fbfaf5' : ballColors[b.n]
        ctx.beginPath()
        ctx.arc(b.x, b.y, r, 0, Math.PI * 2)
        ctx.fill()
        if (b.n > 0) {
          ctx.fillStyle = '#fff'
          ctx.beginPath()
          ctx.arc(b.x, b.y, r * 0.54, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = '#12233d'
          ctx.font = `700 ${r * 0.82}px "Hanken Grotesk Variable", sans-serif`
          ctx.fillText(String(b.n), b.x, b.y + 0.5)
        }
      }
    }

    const intro = (now: number) => {
      draw(now)
      if (introAt !== null && now > introAt + balls.length * 110 + 450) {
        introAt = null
        frame = 0
        draw()
        return
      }
      frame = requestAnimationFrame(intro)
    }

    const rack = (animate: boolean) => {
      cancelAnimationFrame(frame)
      frame = 0
      const gap = R * 2 + 0.5
      balls = [
        { n: 0, ...CUE_SPOT, vx: 0, vy: 0, out: false },
        ...RACK.map(([col, row], i) => ({
          n: i + 1,
          x: W * 0.62 + col * gap,
          y: H / 2 + row * gap,
          vx: 0,
          vy: 0,
          out: false,
        })),
      ]
      setSunk([])
      setNote('start')
      if (animate && !calm) {
        introAt = performance.now() + 350
        frame = requestAnimationFrame(intro)
      } else {
        introAt = null
        draw()
      }
    }

    const step = (dt: number) => {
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

        if (POCKETS.some((p) => Math.hypot(b.x - p.x, b.y - p.y) < p.r)) {
          b.out = true
          b.vx = 0
          b.vy = 0
          if (b.n > 0) {
            setSunk((s) => (s.includes(b.n) ? s : [...s, b.n]))
            setSelected(b.n)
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
      c.x = CUE_SPOT.x
      c.y = CUE_SPOT.y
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
        setNote('scratch')
      }
      draw()
    }

    const shoot = (tx: number, ty: number, power?: number) => {
      const c = cue()
      if (introAt !== null || moving() || c.out) return
      const dx = tx - c.x
      const dy = ty - c.y
      const d = Math.hypot(dx, dy)
      if (d < 1) return
      const speed = power ?? Math.min(MAX_SPEED, Math.max(500, d * 4.5))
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
      scale = width / (W + RAIL * 2)
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round((H + RAIL * 2) * scale * dpr)
      if (!frame) draw()
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    rack(true)
    document.fonts?.ready.then(() => {
      if (!frame) draw()
    })

    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    canvas.addEventListener('click', onClick)

    engineRef.current = {
      rack: () => rack(true),
      shootAt: (n) => {
        const target = balls.find((b) => b.n === n && !b.out)
        const c = cue()
        if (!target || c.out) return
        // Aim at the "ghost ball" spot that sends the target toward the
        // pocket needing the thinnest cut. Fall back to a straight hit.
        let best = { x: target.x, y: target.y, cut: Math.PI / 2.6 }
        for (const p of POCKETS) {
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
        shoot(best.x, best.y, MAX_SPEED * 0.7)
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

  const remaining = roles.map((r) => r.ball as number).filter((n) => !sunk.includes(n))
  const next = remaining[0]
  const cleared = remaining.length === 0
  const lastSunk = sunk.length ? byBall.get(sunk[sunk.length - 1]) : undefined
  const role = byBall.get(selected) ?? roles[0]

  return (
    <div>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="A pool table with a cue ball and six numbered balls, one for each place I have worked or am about to. Click the table or use the Shoot button to play."
        className="block w-full cursor-crosshair touch-manipulation select-none"
        style={{ aspectRatio: `${W + RAIL * 2} / ${H + RAIL * 2}` }}
      />

      {/* The note sits on its own line with a fixed height, so the buttons
          stay put whatever it says. */}
      <div className="mt-3 text-[0.9rem]">
        <p aria-live="polite" className="min-h-[3em] leading-[1.5] text-slate sm:min-h-[1.5em]">
          {cleared
            ? 'Table cleared. That is all six.'
            : note === 'sunk' && lastSunk
              ? `You sank the ${lastSunk.ball}. That one is ${lastSunk.company}.`
              : note === 'scratch'
                ? 'Scratch. The cue ball is back on its spot.'
                : 'Click the table to shoot. Each ball is a place I have worked.'}
        </p>
        <div className="mt-2 flex gap-2">
          {/* Greyed out, not removed, once the table is clear, so nothing jumps. */}
          <button
            type="button"
            disabled={cleared}
            className="button button-plain min-w-[8.5rem] cursor-pointer px-3 py-1 tabular-nums disabled:pointer-events-none disabled:opacity-35"
            onClick={() => engineRef.current?.shootAt(next)}
          >
            {cleared ? 'Shoot' : `Shoot at the ${next}`}
          </button>
          <button
            type="button"
            className="button button-plain cursor-pointer px-3 py-1"
            onClick={() => engineRef.current?.rack()}
          >
            Rack again
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Places I have worked">
        {roles.map((r) => {
          const active = r.ball === selected
          return (
            <button
              key={r.ball}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(r.ball)}
              className={`flex cursor-pointer items-center gap-2 rounded-full border-2 py-1 pl-1.5 pr-3 text-[0.9rem] font-semibold transition-colors ${
                active ? 'border-ink bg-ink text-paper' : 'border-line hover:border-ink'
              }`}
            >
              <Ball number={r.ball} size={22} sunk={sunk.includes(r.ball)} onDark={active} />
              {r.short}
            </button>
          )
        })}
      </div>

      <article key={role.ball} aria-live="polite" className="swap mt-5 min-h-[17rem] sm:min-h-[14.5rem]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6">
          <h3 className="heading text-2xl sm:text-3xl">{role.company}</h3>
          <p className="tabular-nums text-slate">
            {role.to ? `${role.from} to ${role.to}` : `Starting ${role.from}`}
          </p>
        </div>
        <p className="mt-1 font-semibold">
          {role.place ? `${role.role}, ${role.place}` : role.role}
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[0.98rem] leading-snug marker:text-felt">
          {role.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {role.stack.length > 0 && (
          <p className="mt-3 text-[0.9rem] text-slate">{role.stack.join(', ')}</p>
        )}
      </article>
    </div>
  )
}
