"use client"

import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"

interface ControlPanelProps {
  artType: "waves" | "particles" | "spiral" | "mesh"
  setArtType: (type: "waves" | "particles" | "spiral" | "mesh") => void
  speed: number
  setSpeed: (speed: number) => void
  colorScheme: "rainbow" | "neon" | "sunset" | "ocean"
  setColorScheme: (scheme: "rainbow" | "neon" | "sunset" | "ocean") => void
}

export function ControlPanel({ artType, setArtType, speed, setSpeed, colorScheme, setColorScheme }: ControlPanelProps) {
  return (
    <Card className="p-6 bg-card/50 backdrop-blur-sm">
      <h2 className="text-xl font-semibold mb-6">Controles</h2>

      {/* Art Type */}
      <div className="space-y-3 mb-6">
        <Label className="text-sm font-medium">Tipo de Arte</Label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { value: "waves", label: "Ondas" },
            { value: "particles", label: "Partículas" },
            { value: "spiral", label: "Espiral" },
            { value: "mesh", label: "Malha" },
          ].map((type) => (
            <Button
              key={type.value}
              variant={artType === type.value ? "default" : "outline"}
              size="sm"
              onClick={() => setArtType(type.value as any)}
              className="w-full"
            >
              {type.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Speed Control */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium">Velocidade</Label>
          <span className="text-sm text-muted-foreground">{speed.toFixed(1)}x</span>
        </div>
        <Slider
          value={[speed]}
          onValueChange={(value) => setSpeed(value[0])}
          min={0.1}
          max={3}
          step={0.1}
          className="w-full"
        />
      </div>

      {/* Color Scheme */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Esquema de Cores</Label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { value: "rainbow", label: "Arco-íris" },
            { value: "neon", label: "Neon" },
            { value: "sunset", label: "Pôr do Sol" },
            { value: "ocean", label: "Oceano" },
          ].map((scheme) => (
            <Button
              key={scheme.value}
              variant={colorScheme === scheme.value ? "default" : "outline"}
              size="sm"
              onClick={() => setColorScheme(scheme.value as any)}
              className="w-full"
            >
              {scheme.label}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  )
}
