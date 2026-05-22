"use client"

import React from "react"
import { Mic, Music } from "lucide-react"
import { cn } from "@/lib/utils"
import { Slider } from "@/components/elevate/ui/slider"

interface VoiceMusicToggleProps {
  voiceVolume: number // 0-100
  musicVolume: number // 0-100
  onVoiceChange: (val: number) => void
  onMusicChange: (val: number) => void
  className?: string
}

export function VoiceMusicToggle({
  voiceVolume,
  musicVolume,
  onVoiceChange,
  onMusicChange,
  className,
}: VoiceMusicToggleProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-2xl border border-white/5 bg-black/20 p-4 backdrop-blur-sm",
        className
      )}
    >
      <div className="flex items-center gap-4">
        <Mic className="h-4 w-4 text-white/50" />
        <Slider
          value={[voiceVolume]}
          max={100}
          onValueChange={(v) => onVoiceChange(v[0])}
          className="flex-1"
        />
      </div>
      <div className="flex items-center gap-4">
        <Music className="h-4 w-4 text-white/50" />
        <Slider
          value={[musicVolume]}
          max={100}
          onValueChange={(v) => onMusicChange(v[0])}
          className="flex-1"
        />
      </div>
      <div className="flex justify-between px-8 text-[10px] font-medium uppercase tracking-wider text-white/30">
        <span>Voice</span>
        <span>Music</span>
      </div>
    </div>
  )
}
