"use client"

import React from "react"
import { PlayerFull } from "@/components/elevate/features/player/player-full"
import { Button } from "@/components/elevate/ui/button"
import { motion } from "framer-motion"

interface PlayerPreviewStepProps {
  onFinish: () => void
  onBack?: () => void
}

const dict = {
  player: {
    instruction: "Your first session is ready.",
    button: "Begin Journey",
    title: "Neural Recalibration",
    category: "Prosperity",
  }
}

export const PlayerPreviewStep: React.FC<PlayerPreviewStepProps> = ({ onFinish, onBack }) => {
  const [isPlaying, setIsPlaying] = React.useState(false)
  
  return (
    <div className="relative min-h-[80vh] w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl">
      <PlayerFull
        title={dict.player.title}
        category={dict.player.category}
        imageSrc="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1000"
        currentAffirmation="I am aligned with the frequency of abundance."
        isPlaying={isPlaying}
        loopMode="off"
        currentTime={120}
        duration={600}
        voiceVolume={80}
        musicVolume={60}
        onTogglePlay={() => setIsPlaying(!isPlaying)}
        onToggleLoop={() => {}}
        onSeek={() => {}}
        onVoiceChange={() => {}}
        onMusicChange={() => {}}
        onCollapse={onBack || (() => {})}
        collapseVariant="back"
        hideActionButtons={true}
        isEmbedded={true}
        className="z-0 pb-24"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.5 }}
        className="absolute bottom-6 left-0 right-0 z-50 px-6"
      >
        <Button
          onClick={onFinish}
          className="h-12 w-full rounded-full bg-primary text-lg font-bold text-black shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all hover:scale-[1.02]"
          size="lg"
        >
          {dict.player.button}
        </Button>
      </motion.div>
    </div>
  )
}
