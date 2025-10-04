"use client"

import { useEffect, useRef } from "react"

interface ArtCanvasProps {
  isPlaying: boolean
  artType: "waves" | "particles" | "spiral" | "mesh"
  speed: number
  colorScheme: "rainbow" | "neon" | "sunset" | "ocean"
}

export function ArtCanvas({ isPlaying, artType, speed, colorScheme }: ArtCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * window.devicePixelRatio
      canvas.height = rect.height * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    let time = 0

    const getColors = () => {
      switch (colorScheme) {
        case "rainbow":
          return ["#FF006E", "#8338EC", "#3A86FF", "#06FFA5", "#FFBE0B"]
        case "neon":
          return ["#FF10F0", "#00F0FF", "#39FF14", "#FF073A", "#FFF700"]
        case "sunset":
          return ["#FF6B35", "#F7931E", "#FDC830", "#F37335", "#C73866"]
        case "ocean":
          return ["#0077BE", "#00B4D8", "#90E0EF", "#48CAE4", "#023E8A"]
      }
    }

    const drawWaves = () => {
      const width = canvas.width / window.devicePixelRatio
      const height = canvas.height / window.devicePixelRatio

      ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
      ctx.fillRect(0, 0, width, height)

      const colors = getColors()
      const waves = 5

      for (let i = 0; i < waves; i++) {
        ctx.beginPath()
        ctx.strokeStyle = colors[i % colors.length]
        ctx.lineWidth = 3

        for (let x = 0; x < width; x += 2) {
          const y =
            height / 2 +
            Math.sin(x * 0.01 + time * 0.02 * speed + i * 0.5) * 50 +
            Math.sin(x * 0.02 + time * 0.03 * speed + i * 0.3) * 30

          if (x === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }
        ctx.stroke()
      }
    }

    const drawParticles = () => {
      const width = canvas.width / window.devicePixelRatio
      const height = canvas.height / window.devicePixelRatio

      ctx.fillStyle = "rgba(0, 0, 0, 0.1)"
      ctx.fillRect(0, 0, width, height)

      const colors = getColors()
      const particleCount = 100

      for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2
        const radius = 100 + Math.sin(time * 0.01 * speed + i * 0.1) * 50

        const x = width / 2 + Math.cos(angle + time * 0.02 * speed) * radius
        const y = height / 2 + Math.sin(angle + time * 0.02 * speed) * radius

        ctx.beginPath()
        ctx.arc(x, y, 3, 0, Math.PI * 2)
        ctx.fillStyle = colors[i % colors.length]
        ctx.fill()

        // Connect particles
        if (i > 0) {
          const prevAngle = ((i - 1) / particleCount) * Math.PI * 2
          const prevRadius = 100 + Math.sin(time * 0.01 * speed + (i - 1) * 0.1) * 50
          const prevX = width / 2 + Math.cos(prevAngle + time * 0.02 * speed) * prevRadius
          const prevY = height / 2 + Math.sin(prevAngle + time * 0.02 * speed) * prevRadius

          ctx.beginPath()
          ctx.moveTo(prevX, prevY)
          ctx.lineTo(x, y)
          ctx.strokeStyle = colors[i % colors.length] + "40"
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }
    }

    const drawSpiral = () => {
      const width = canvas.width / window.devicePixelRatio
      const height = canvas.height / window.devicePixelRatio

      ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
      ctx.fillRect(0, 0, width, height)

      const colors = getColors()
      const spirals = 3

      for (let s = 0; s < spirals; s++) {
        ctx.beginPath()
        ctx.strokeStyle = colors[s % colors.length]
        ctx.lineWidth = 2

        for (let i = 0; i < 200; i++) {
          const angle = i * 0.1 + time * 0.02 * speed + (s * Math.PI * 2) / spirals
          const radius = i * 1.5

          const x = width / 2 + Math.cos(angle) * radius
          const y = height / 2 + Math.sin(angle) * radius

          if (i === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }
        ctx.stroke()
      }
    }

    const drawMesh = () => {
      const width = canvas.width / window.devicePixelRatio
      const height = canvas.height / window.devicePixelRatio

      ctx.fillStyle = "rgba(0, 0, 0, 0.1)"
      ctx.fillRect(0, 0, width, height)

      const colors = getColors()
      const gridSize = 20
      const cols = Math.floor(width / gridSize)
      const rows = Math.floor(height / gridSize)

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * gridSize
          const y = j * gridSize

          const z = Math.sin(i * 0.2 + time * 0.02 * speed) * Math.cos(j * 0.2 + time * 0.03 * speed) * 20

          const colorIndex = Math.floor((z + 20) / 8) % colors.length

          ctx.beginPath()
          ctx.arc(x, y, 2 + z * 0.1, 0, Math.PI * 2)
          ctx.fillStyle = colors[colorIndex]
          ctx.fill()

          // Draw connections
          if (i < cols - 1) {
            ctx.beginPath()
            ctx.moveTo(x, y)
            ctx.lineTo(x + gridSize, y)
            ctx.strokeStyle = colors[colorIndex] + "40"
            ctx.lineWidth = 1
            ctx.stroke()
          }
          if (j < rows - 1) {
            ctx.beginPath()
            ctx.moveTo(x, y)
            ctx.lineTo(x, y + gridSize)
            ctx.strokeStyle = colors[colorIndex] + "40"
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      if (!isPlaying) return

      switch (artType) {
        case "waves":
          drawWaves()
          break
        case "particles":
          drawParticles()
          break
        case "spiral":
          drawSpiral()
          break
        case "mesh":
          drawMesh()
          break
      }

      time++
      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying, artType, speed, colorScheme])

  return <canvas ref={canvasRef} className="w-full h-[600px] bg-black/95" />
}
