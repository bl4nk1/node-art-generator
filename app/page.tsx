"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArtCanvas } from "@/components/art-canvas"
import { ControlPanel } from "@/components/control-panel"
import { Play, Pause, RotateCcw } from "lucide-react"

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(true)
  const [artType, setArtType] = useState<"waves" | "particles" | "spiral" | "mesh">("waves")
  const [speed, setSpeed] = useState(1)
  const [colorScheme, setColorScheme] = useState<"rainbow" | "neon" | "sunset" | "ocean">("rainbow")

  const handleReset = () => {
    setIsPlaying(false)
    setTimeout(() => setIsPlaying(true), 100)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">
              <span className="font-mono text-primary">code</span>
              <span className="text-muted-foreground mx-2">+</span>
              <span className="font-serif italic">art</span>
            </h1>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" onClick={() => setIsPlaying(!isPlaying)} className="rounded-full">
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
              <Button variant="outline" size="icon" onClick={handleReset} className="rounded-full bg-transparent">
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
          {/* Canvas Area */}
          <Card className="overflow-hidden border-2 bg-card/50 backdrop-blur-sm">
            <ArtCanvas isPlaying={isPlaying} artType={artType} speed={speed} colorScheme={colorScheme} />
          </Card>

          {/* Control Panel */}
          <div className="space-y-6">
            <ControlPanel
              artType={artType}
              setArtType={setArtType}
              speed={speed}
              setSpeed={setSpeed}
              colorScheme={colorScheme}
              setColorScheme={setColorScheme}
            />

            {/* Info Card */}
            <Card className="p-6 bg-card/50 backdrop-blur-sm">
              <h3 className="font-semibold mb-3 text-lg">Sobre o Projeto</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Um gerador de arte generativa criado com Node.js e Canvas API. Explore diferentes padrões visuais e
                animações em tempo real.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">Node.js</span>
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  Canvas API
                </span>
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  Generative Art
                </span>
              </div>
            </Card>
          </div>
        </div>

        {/* Gallery Section */}
        <section className="mt-12">
          <h2 className="text-3xl font-bold mb-6 text-balance">Padrões Disponíveis</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Ondas Fluidas", type: "waves" as const, desc: "Ondas sinusoidais coloridas" },
              { name: "Partículas", type: "particles" as const, desc: "Sistema de partículas dinâmico" },
              { name: "Espiral", type: "spiral" as const, desc: "Espiral hipnótica rotativa" },
              { name: "Malha 3D", type: "mesh" as const, desc: "Grade tridimensional animada" },
            ].map((pattern) => (
              <Card
                key={pattern.type}
                className={`p-4 cursor-pointer transition-all hover:scale-105 ${
                  artType === pattern.type ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setArtType(pattern.type)}
              >
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg mb-3" />
                <h3 className="font-semibold mb-1">{pattern.name}</h3>
                <p className="text-xs text-muted-foreground">{pattern.desc}</p>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">© 2025 Code + Art • Projeto Node.js Criativo</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                GitHub
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Documentação
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
