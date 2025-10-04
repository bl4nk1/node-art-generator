const express = require("express")
const path = require("path")

const app = express()
const PORT = process.env.PORT || 3000

// Serve static files
app.use(express.static("public"))

// Route for home page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"))
})

// Start server
app.listen(PORT, () => {
  console.log(`🎨 Servidor rodando em http://localhost:${PORT}`)
  console.log(`[v0] Arte generativa disponível!`)
})
