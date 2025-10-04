// Estado da aplicação
const state = {
  isPlaying: true,
  artType: "waves",
  speed: 1,
  colorScheme: "rainbow",
  time: 0,
}

// Canvas setup
const canvas = document.getElementById("artCanvas")
const ctx = canvas.getContext("2d")
let animationId

// Resize canvas
function resizeCanvas() {
  const rect = canvas.getBoundingClientRect()
  canvas.width = rect.width * window.devicePixelRatio
  canvas.height = rect.height * window.devicePixelRatio
  ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
}

resizeCanvas()
window.addEventListener("resize", resizeCanvas)

// Color schemes
const colorSchemes = {
  rainbow: ["#FF006E", "#8338EC", "#3A86FF", "#06FFA5", "#FFBE0B"],
  neon: ["#FF10F0", "#00F0FF", "#39FF14", "#FF073A", "#FFF700"],
  sunset: ["#FF6B35", "#F7931E", "#FDC830", "#F37335", "#C73866"],
  ocean: ["#0077BE", "#00B4D8", "#90E0EF", "#48CAE4", "#023E8A"],
}

function getColors() {
  return colorSchemes[state.colorScheme]
}

// Drawing functions
function drawWaves() {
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
        Math.sin(x * 0.01 + state.time * 0.02 * state.speed + i * 0.5) * 50 +
        Math.sin(x * 0.02 + state.time * 0.03 * state.speed + i * 0.3) * 30

      if (x === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    }
    ctx.stroke()
  }
}

function drawParticles() {
  const width = canvas.width / window.devicePixelRatio
  const height = canvas.height / window.devicePixelRatio

  ctx.fillStyle = "rgba(0, 0, 0, 0.1)"
  ctx.fillRect(0, 0, width, height)

  const colors = getColors()
  const particleCount = 100

  for (let i = 0; i < particleCount; i++) {
    const angle = (i / particleCount) * Math.PI * 2
    const radius = 100 + Math.sin(state.time * 0.01 * state.speed + i * 0.1) * 50

    const x = width / 2 + Math.cos(angle + state.time * 0.02 * state.speed) * radius
    const y = height / 2 + Math.sin(angle + state.time * 0.02 * state.speed) * radius

    ctx.beginPath()
    ctx.arc(x, y, 3, 0, Math.PI * 2)
    ctx.fillStyle = colors[i % colors.length]
    ctx.fill()

    if (i > 0) {
      const prevAngle = ((i - 1) / particleCount) * Math.PI * 2
      const prevRadius = 100 + Math.sin(state.time * 0.01 * state.speed + (i - 1) * 0.1) * 50
      const prevX = width / 2 + Math.cos(prevAngle + state.time * 0.02 * state.speed) * prevRadius
      const prevY = height / 2 + Math.sin(prevAngle + state.time * 0.02 * state.speed) * prevRadius

      ctx.beginPath()
      ctx.moveTo(prevX, prevY)
      ctx.lineTo(x, y)
      ctx.strokeStyle = colors[i % colors.length] + "40"
      ctx.lineWidth = 1
      ctx.stroke()
    }
  }
}

function drawSpiral() {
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
      const angle = i * 0.1 + state.time * 0.02 * state.speed + (s * Math.PI * 2) / spirals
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

function drawMesh() {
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

      const z =
        Math.sin(i * 0.2 + state.time * 0.02 * state.speed) * Math.cos(j * 0.2 + state.time * 0.03 * state.speed) * 20

      const colorIndex = Math.floor((z + 20) / 8) % colors.length

      ctx.beginPath()
      ctx.arc(x, y, 2 + z * 0.1, 0, Math.PI * 2)
      ctx.fillStyle = colors[colorIndex]
      ctx.fill()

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

// Animation loop
function animate() {
  if (!state.isPlaying) return

  switch (state.artType) {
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

  state.time++
  animationId = requestAnimationFrame(animate)
}

// Controls
const playPauseBtn = document.getElementById("playPauseBtn")
const playIcon = document.getElementById("playIcon")
const pauseIcon = document.getElementById("pauseIcon")
const resetBtn = document.getElementById("resetBtn")

playPauseBtn.addEventListener("click", () => {
  state.isPlaying = !state.isPlaying

  if (state.isPlaying) {
    playIcon.style.display = "none"
    pauseIcon.style.display = "block"
    animate()
  } else {
    playIcon.style.display = "block"
    pauseIcon.style.display = "none"
    cancelAnimationFrame(animationId)
  }
})

resetBtn.addEventListener("click", () => {
  state.time = 0
  ctx.fillStyle = "#000"
  ctx.fillRect(0, 0, canvas.width, canvas.height)
})

// Pattern buttons
document.querySelectorAll(".btn-pattern").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".btn-pattern").forEach((b) => b.classList.remove("active"))
    btn.classList.add("active")
    state.artType = btn.dataset.type
    state.time = 0
  })
})

// Speed slider
const speedSlider = document.getElementById("speedSlider")
const speedValue = document.getElementById("speedValue")

speedSlider.addEventListener("input", (e) => {
  state.speed = Number.parseFloat(e.target.value)
  speedValue.textContent = state.speed.toFixed(1)
})

// Color scheme buttons
document.querySelectorAll(".btn-color").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".btn-color").forEach((b) => b.classList.remove("active"))
    btn.classList.add("active")
    state.colorScheme = btn.dataset.scheme
  })
})

// Start animation
animate()

console.log("[v0] Arte generativa iniciada")
