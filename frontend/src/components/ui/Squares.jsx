import { useEffect, useRef } from 'react'

export default function Squares({
  speed = 0.5,
  squareSize = 40,
  direction = 'diagonal',
  borderColor = '#E5E2DA',
  hoverFillColor = '#EDEBE4',
  className = '',
}) {
  const canvasRef = useRef(null)
  const reqRef = useRef(null)
  const gridOffset = useRef({ x: 0, y: 0 })
  const hoveredSquare = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const ox = ((gridOffset.current.x % squareSize) + squareSize) % squareSize
      const oy = ((gridOffset.current.y % squareSize) + squareSize) % squareSize

      for (let x = -squareSize + ox; x < canvas.width + squareSize; x += squareSize) {
        for (let y = -squareSize + oy; y < canvas.height + squareSize; y += squareSize) {
          const col = Math.round((x - ox) / squareSize)
          const row = Math.round((y - oy) / squareSize)

          if (
            hoveredSquare.current &&
            hoveredSquare.current.col === col &&
            hoveredSquare.current.row === row
          ) {
            ctx.fillStyle = hoverFillColor
            ctx.fillRect(x, y, squareSize, squareSize)
          }

          ctx.strokeStyle = borderColor
          ctx.lineWidth = 0.8
          ctx.strokeRect(x, y, squareSize, squareSize)
        }
      }
    }

    const animate = () => {
      const s = Math.max(speed, 0.05)
      if (direction === 'diagonal') {
        gridOffset.current.x += s
        gridOffset.current.y += s
      } else if (direction === 'right') {
        gridOffset.current.x += s
      } else if (direction === 'left') {
        gridOffset.current.x -= s
      } else if (direction === 'down') {
        gridOffset.current.y += s
      } else if (direction === 'up') {
        gridOffset.current.y -= s
      }
      draw()
      reqRef.current = requestAnimationFrame(animate)
    }

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      const mx = e.clientX - rect.left
      const my = e.clientY - rect.top
      const ox = ((gridOffset.current.x % squareSize) + squareSize) % squareSize
      const oy = ((gridOffset.current.y % squareSize) + squareSize) % squareSize
      hoveredSquare.current = {
        col: Math.round((mx - ox) / squareSize),
        row: Math.round((my - oy) / squareSize),
      }
    }

    const onMouseLeave = () => {
      hoveredSquare.current = null
    }

    canvas.addEventListener('mousemove', onMouseMove)
    canvas.addEventListener('mouseleave', onMouseLeave)
    reqRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(reqRef.current)
      canvas.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [speed, squareSize, direction, borderColor, hoverFillColor])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block' }}
      className={className}
    />
  )
}
