import { useEffect, useRef } from 'react'

/* ------------------------------------------------------------------
   Animated neural network drawn on a <canvas>.
   - A small feed-forward network (layers of nodes) that drifts gently.
   - "Signals" travel forward along the connections, like a forward pass.
   - Nodes near the mouse pointer glow slightly.
   Performance: pauses when off-screen or when the tab is hidden.
   Accessibility: with "reduced motion" enabled it draws one still frame.
   ------------------------------------------------------------------ */

interface Node { bx: number; by: number; x: number; y: number; phase: number; layer: number; glow: number }
interface Pulse { from: Node; to: Node; t: number; speed: number }

function readColor(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '37 40 36'
}

export function NeuralBackground({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let nodes: Node[] = []
    let layers: Node[][] = []
    let pulses: Pulse[] = []
    let w = 0, h = 0, raf = 0, running = false, visible = true
    let nodeRGB = readColor('--canvas-node')
    let accentRGB = readColor('--canvas-accent')
    const pointer = { x: -9999, y: -9999 }

    function build() {
      const rect = canvas!.getBoundingClientRect()
      w = rect.width; h = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas!.width = Math.round(w * dpr)
      canvas!.height = Math.round(h * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)

      const mobile = w < 768
      // Network sits on the right on desktop, spread across on mobile (faded behind text).
      const sizes = mobile ? [3, 5, 5, 3] : [4, 6, 7, 6, 3]
      const left = mobile ? w * 0.08 : w * 0.52
      const right = mobile ? w * 0.92 : w * 0.96
      const top = h * (mobile ? 0.1 : 0.16)
      const bottom = h * (mobile ? 0.9 : 0.86)

      layers = sizes.map((count, li) => {
        const x = left + ((right - left) * li) / (sizes.length - 1)
        return Array.from({ length: count }, (_, i) => {
          const y = top + ((bottom - top) * (i + 1)) / (count + 1) + (Math.random() - 0.5) * 18
          return { bx: x + (Math.random() - 0.5) * 24, by: y, x, y, phase: Math.random() * Math.PI * 2, layer: li, glow: 0 }
        })
      })
      nodes = layers.flat()
      pulses = []
    }

    function spawnPulse() {
      const li = Math.floor(Math.random() * (layers.length - 1))
      const a = layers[li][Math.floor(Math.random() * layers[li].length)]
      const b = layers[li + 1][Math.floor(Math.random() * layers[li + 1].length)]
      pulses.push({ from: a, to: b, t: 0, speed: 0.004 + Math.random() * 0.004 })
    }

    function draw(time: number) {
      ctx!.clearRect(0, 0, w, h)
      const still = reduce.matches
      const s = time / 1000

      for (const n of nodes) {
        n.x = n.bx + (still ? 0 : Math.sin(s * 0.35 + n.phase) * 5)
        n.y = n.by + (still ? 0 : Math.cos(s * 0.3 + n.phase) * 6)
        const d = Math.hypot(n.x - pointer.x, n.y - pointer.y)
        const target = d < 140 ? 1 - d / 140 : 0
        n.glow += (target - n.glow) * 0.08
      }

      // Connections between neighbouring layers
      ctx!.lineWidth = 1
      for (let li = 0; li < layers.length - 1; li++) {
        for (const a of layers[li]) {
          for (const b of layers[li + 1]) {
            const g = Math.max(a.glow, b.glow)
            ctx!.strokeStyle = `rgb(${nodeRGB} / ${0.1 + g * 0.2})`
            ctx!.beginPath(); ctx!.moveTo(a.x, a.y); ctx!.lineTo(b.x, b.y); ctx!.stroke()
          }
        }
      }

      // Signals travelling forward
      if (!still) {
        if (pulses.length < 9 && Math.random() < 0.06) spawnPulse()
        pulses = pulses.filter((p) => p.t < 1)
        for (const p of pulses) {
          p.t += p.speed
          const x = p.from.x + (p.to.x - p.from.x) * p.t
          const y = p.from.y + (p.to.y - p.from.y) * p.t
          const alpha = Math.sin(p.t * Math.PI)
          ctx!.fillStyle = `rgb(${accentRGB} / ${0.85 * alpha})`
          ctx!.beginPath(); ctx!.arc(x, y, 2.4, 0, Math.PI * 2); ctx!.fill()
          if (p.t > 0.97) p.to.glow = Math.min(1, p.to.glow + 0.6)
        }
      }

      // Nodes
      for (const n of nodes) {
        const r = 3.2 + n.glow * 2.2
        ctx!.fillStyle = `rgb(${nodeRGB} / ${0.08 + n.glow * 0.12})`
        ctx!.beginPath(); ctx!.arc(n.x, n.y, r + 5, 0, Math.PI * 2); ctx!.fill()
        ctx!.fillStyle = n.glow > 0.15 ? `rgb(${accentRGB} / ${0.55 + n.glow * 0.45})` : `rgb(${nodeRGB} / 0.42)`
        ctx!.beginPath(); ctx!.arc(n.x, n.y, r, 0, Math.PI * 2); ctx!.fill()
      }
    }

    function loop(time: number) {
      draw(time)
      if (running) raf = requestAnimationFrame(loop)
    }
    function start() {
      if (running || reduce.matches || !visible || document.hidden) return
      running = true; raf = requestAnimationFrame(loop)
    }
    function stop() { running = false; cancelAnimationFrame(raf) }
    function redrawStill() { draw(0) }

    build()
    if (reduce.matches) redrawStill(); else start()

    const ro = new ResizeObserver(() => { build(); if (!running) redrawStill() })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop() })
    io.observe(canvas)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)
    const onMotion = () => { if (reduce.matches) { stop(); redrawStill() } else start() }
    reduce.addEventListener('change', onMotion)
    const onTheme = () => { nodeRGB = readColor('--canvas-node'); accentRGB = readColor('--canvas-accent'); if (!running) redrawStill() }
    window.addEventListener('themechange', onTheme)
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top
    }
    const onLeave = () => { pointer.x = -9999; pointer.y = -9999 }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    return () => {
      stop(); ro.disconnect(); io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      reduce.removeEventListener('change', onMotion)
      window.removeEventListener('themechange', onTheme)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />
}
