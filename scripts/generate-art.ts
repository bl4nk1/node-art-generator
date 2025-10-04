/**
 * Node.js Script - Gerador de Arte ASCII para Terminal
 * Execute com: node scripts/generate-art.ts
 */

const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
}

function clearScreen() {
  console.clear()
}

function generateWaveArt(frame: number) {
  const width = 80
  const height = 20
  const chars = ["░", "▒", "▓", "█"]

  let output = "\n"

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const wave1 = Math.sin(x * 0.1 + frame * 0.1) * 5
      const wave2 = Math.cos(x * 0.15 + frame * 0.15) * 3
      const value = wave1 + wave2 + height / 2

      const distance = Math.abs(y - value)
      const charIndex = Math.min(Math.floor(distance), chars.length - 1)

      const colorCode = [colors.cyan, colors.blue, colors.magenta, colors.red][charIndex % 4]
      output += colorCode + chars[charIndex] + colors.reset
    }
    output += "\n"
  }

  return output
}

function generateMatrixRain(frame: number) {
  const width = 80
  const height = 20
  const chars = "01アイウエオカキクケコサシスセソタチツテト"

  let output = "\n"

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const seed = Math.sin(x * 12.9898 + y * 78.233 + frame * 0.1) * 43758.5453
      const value = seed - Math.floor(seed)

      if (value > 0.95) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        output += colors.green + colors.bright + char + colors.reset
      } else if (value > 0.85) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        output += colors.green + char + colors.reset
      } else {
        output += " "
      }
    }
    output += "\n"
  }

  return output
}

function generateSpiral(frame: number) {
  const width = 80
  const height = 20
  const centerX = width / 2
  const centerY = height / 2

  let output = "\n"

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = x - centerX
      const dy = (y - centerY) * 2 // Compensate for character aspect ratio
      const distance = Math.sqrt(dx * dx + dy * dy)
      const angle = Math.atan2(dy, dx)

      const spiral = (angle + distance * 0.2 - frame * 0.1) % (Math.PI * 2)
      const value = Math.sin(spiral * 3) * 0.5 + 0.5

      if (value > 0.7) {
        output += colors.magenta + "●" + colors.reset
      } else if (value > 0.4) {
        output += colors.cyan + "○" + colors.reset
      } else {
        output += " "
      }
    }
    output += "\n"
  }

  return output
}

async function animate() {
  console.log(colors.bright + colors.cyan + "\n🎨 GERADOR DE ARTE NODE.JS\n" + colors.reset)
  console.log("Pressione Ctrl+C para sair\n")

  let frame = 0
  const patterns = [generateWaveArt, generateMatrixRain, generateSpiral]
  let currentPattern = 0

  setInterval(() => {
    clearScreen()
    console.log(colors.bright + colors.yellow + "code + art" + colors.reset)
    console.log(colors.cyan + "═".repeat(80) + colors.reset)

    const pattern = patterns[currentPattern]
    console.log(pattern(frame))

    console.log(colors.cyan + "═".repeat(80) + colors.reset)
    console.log(`Frame: ${frame} | Padrão: ${currentPattern + 1}/${patterns.length}`)

    frame++

    // Muda de padrão a cada 100 frames
    if (frame % 100 === 0) {
      currentPattern = (currentPattern + 1) % patterns.length
    }
  }, 50)
}

// Inicia a animação
animate()

console.log("[v0] Script de arte generativa iniciado")
