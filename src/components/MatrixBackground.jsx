import React, { useEffect, useRef } from 'react'

export default function MatrixBackground({ running }) {
  const canvasRef = useRef(null)
  const stateRef = useRef({ running: false })

  useEffect(() => { stateRef.current.running = running }, [running])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const fontSize = 12
    const chars = '01|01⟩⟨ψHXZCNOT⊗√∑∫∂λφπ⟨|⟩01'
    let cols = Math.floor(canvas.width / fontSize)
    let drops = Array.from({ length: cols }, () => Math.random() * -100)

    const draw = () => {
      const { running } = stateRef.current
      ctx.fillStyle = running ? 'rgba(2,8,5,0.04)' : 'rgba(2,8,5,0.06)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const speed = running ? 1.5 : 0.5
      cols = Math.floor(canvas.width / fontSize)
      if (drops.length !== cols) drops = Array.from({ length: cols }, () => Math.random() * -100)

      drops.forEach((y, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)]
        const brightness = running ? (Math.random() > 0.95 ? 1 : 0.3) : 0.15
        ctx.fillStyle = running
          ? `rgba(0, 255, 100, ${brightness})`
          : `rgba(0, 180, 60, ${brightness})`
        ctx.font = `${fontSize}px 'Share Tech Mono', monospace`
        ctx.fillText(char, i * fontSize, y * fontSize)

        if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0
        drops[i] += speed
      })

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <canvas ref={canvasRef} style={{
      position: 'fixed', top: 0, left: 0,
      width: '100%', height: '100%',
      pointerEvents: 'none', zIndex: 0, opacity: 0.6
    }} />
  )
}
